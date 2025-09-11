<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sms:sign:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>

      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sms:sign:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sms:sign:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <signDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listSign, getSign, delSign } from '@/apis/sms/sign'
import signDetailDialog from '@views/sms/sign/signDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'Sign'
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
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getSign(row.signId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}
const tableRef = ref()
const onDel = (row) => {
  ElMessageBox.confirm(`是否确认删除${row.signName}`, '', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delSign(row.signId).then((response) => {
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
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listSign(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}
const onSubmit = () => {
  getList()
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}
onActivated(() => {
  getList()
})
</script>
