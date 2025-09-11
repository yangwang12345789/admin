<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      ref="tableRef"
      searchPaddingLeft="24px"
      rowKey="jobId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sys:job:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          >新增</el-button
        >
        <el-button
          size="small"
          v-hasPermi="['sys:job:pause']"
          class="filter-item"
          type="warning"
          @click="onPause"
          >暂停运行</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['sys:job:run']"
          class="filter-item"
          type="success"
          @click="onRun"
          >立即运行</el-button
        >
        <el-button
          size="small"
          v-hasPermi="['sys:job:resume']"
          class="filter-item"
          type="primary"
          @click="onResume"
          >恢复运行</el-button
        >
        <el-button
          size="small"
          v-hasPermi="['sys:job:delete']"
          class="filter-item"
          type="danger"
          icon="delete"
          @click="onDel"
          >删除</el-button
        >
      </template>
      <template #status="scope">
        <EnumTag :mapping="statusOptionsMapping" name="status" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sys:job:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sys:job:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <jobDetailDialog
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
import { listJob, getJobInfo, delJob, pauseJob, runJob, resumeJob } from '@/apis/system/job'
import { statusOptionsMapping } from '@/apis/system/user'
import jobDetailDialog from '@views/system/job/jobDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'

defineOptions({
  name: 'SystemJob'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const loading = ref(true)
const tableRef = ref()
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})
const searchFormRules = reactive({})
const cancleRef = ref({})
let selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}

const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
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
    getJobInfo(row.jobId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data.scheduleJobVO
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}
const onPause = () => {
  const multiple = !!selectTableRow.value.length

  if (!multiple) {
    ElMessage.info('请勾选任务')
    return
  }
  const jobIds = selectTableRow.value.map((item) => item.jobId)

  ElMessageBox.confirm('是否确认暂停运行', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    pauseJob(jobIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('暂停成功')
      }
    })
  })
}
const onRun = () => {
  const multiple = !!selectTableRow.value.length

  if (!multiple) {
    ElMessage.info('请勾选任务')
    return
  }
  const jobIds = selectTableRow.value.map((item) => item.jobId)

  ElMessageBox.confirm('是否确认立即运行', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    runJob(jobIds).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        onRefresh()
        ElMessage.success('运行成功')
      }
    })
  })
}
const onResume = () => {
  const multiple = !!selectTableRow.value.length

  if (!multiple) {
    ElMessage.info('请勾选任务')
    return
  }
  const jobIds = selectTableRow.value.map((item) => item.jobId)

  ElMessageBox.confirm('是否确认恢复运行', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    resumeJob(jobIds).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        onRefresh()
        ElMessage.success('恢复成功')
      }
    })
  })
}

const onDel = (row) => {
  const multiple = !!selectTableRow.value.length

  if (!multiple && !row.jobId) {
    ElMessage.info('请勾选任务')
    return
  }
  const jobIds = multiple ? selectTableRow.value.map((item) => item.jobId) : [row.jobId]

  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delJob(jobIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listJob(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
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
onActivated(() => {
  getList()
})
</script>

<style scoped lang="scss">
.view-text {
  color: #409eff;
  cursor: pointer;
  display: block;
}
.off-text {
  color: #ff4949;
}
.el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
</style>
