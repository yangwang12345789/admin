<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      :searchSpan="4"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['email:template:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #isHaveParam="scope">
        <span v-if="scope.row.isHaveParam === 1">是</span>
        <span v-else>否</span>
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            v-hasPermi="['email:template:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="onEdit(scope.row, 'view')"
            >查看</el-button
          >
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['email:template:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['email:template:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <templateDetailDialog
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
import { queryEmailTempList, queryEmailTempInfo, deleteEmailTemp } from '@/apis/email/template'
import templateDetailDialog from '@views/email/template/templateDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'EmailTemplate'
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

const onEdit = (row, actionType) => {
  if (row) {
    queryEmailTempInfo(row.emailTempId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = actionType
        dialogVisible.value = true
      }
    })
  }
}
const tableRef = ref()
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteEmailTemp(row.tempId).then((response) => {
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
  queryEmailTempList(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
