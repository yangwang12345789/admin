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
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sms:companyTask:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #userType="scope">
        <EnumTag :mapping="userTypeOptionsMapping" name="userType" :scope="scope" />
      </template>
      <template #taskStatus="scope">
        <EnumTag :mapping="taskStatusOptionsMapping" name="taskStatus" :scope="scope" />
      </template>
      <template #taskUserType="scope">
        <EnumTag :mapping="tempTypeOptionsMapping" name="taskUserType" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sms:companyTask:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sms:companyTask:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <taskDetailDialog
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
import { columns } from './taskConstants'
import {
  listCompanyTask,
  getCompanyTask,
  delCompanyTask,
  userTypeOptionsMapping,
  taskStatusOptionsMapping,
  tempTypeOptionsMapping
} from '@/apis/sms/company'
import taskDetailDialog from '@views/sms/company/taskDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
defineOptions({
  name: 'SmsTask'
})

const route = useRoute()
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
    getCompanyTask(row.comTaskId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data.companyTaskVO
        type.value = 'edit'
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
    delCompanyTask(row.comTaskId).then((response) => {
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
  queryParams.comId = route.query.comId
  listCompanyTask(Object.assign({}, pagination, queryParams)).then((response) => {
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
