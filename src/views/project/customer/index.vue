<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      searchPaddingLeft="24px"
      ref="tableRef"
      @onSelectAutoList="onSelectAutoList"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @on-submit="onSubmit"
      @reset="reset"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['project:customer:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            size="small"
            v-hasPermi="['project:customer:view']"
            link
            type="primary"
            icon="view"
            @click="onEdit(scope.row, 'view')"
            >查看</el-button
          >
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['project:customer:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['project:customer:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <customerDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { listCustomer, getCustomer, delCustomer } from '@/apis/project/customer'
import customerDetailDialog from '@views/project/customer/customerDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import useAuthStore from '@stores/useAuthStore'
const userStore = useAuthStore()

defineOptions({
  name: 'Customer'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const onAdd = () => {
  type.value = 'add'

  const salesName = userStore.user?.showname
  const salesId = userStore.user?.userId || -1
  dialogData.value = {
    salesName,
    salesId
  }
  dialogVisible.value = true
}

const onEdit = (row, acitonType) => {
  if (row) {
    getCustomer(row.customerId).then((response) => {
      if (response.resCode === '200') {
        const { createBy, updateBy, ...otherData } = response.data.customer

        dialogData.value = otherData
        type.value = acitonType
        dialogVisible.value = true
      }
    })
  }
}

const onSelectAutoList = (name, v, type) => {
  if (type === 'select') {
    pagination.salesId = v
  } else {
    pagination.salesId = undefined
  }
}
const tableRef = ref()
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delCustomer(row.customerId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
      } else {
        searchParams[item.name] =
          Array.isArray(item?.value) && item.value[0] === null && item.value[1] === null
            ? undefined
            : item?.value
      }
    }
  }
  return searchParams
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listCustomer(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    salesId: undefined
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}

onActivated(() => {
  getList()
})
</script>
