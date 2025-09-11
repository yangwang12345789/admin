<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['sms:send:send']"
          type="primary"
          icon="upload"
          size="small"
          @click="onSingleSend"
          >单条发送</el-button
        >
        <el-button
          v-hasPermi="['sms:send:import']"
          type="success"
          icon="upload"
          size="small"
          @click="onSend"
          >批量发送</el-button
        >
        <el-button
          v-hasPermi="['sms:send:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #smsType="scope">
        <el-tag v-if="scope.row.smsType == 0">短信</el-tag>
        <el-tag v-if="scope.row.smsType == 1" type="success">彩信</el-tag>
      </template>
      <template #messageType="scope">
        <el-tag v-if="scope.row.messageType == 1">验证码</el-tag>
        <el-tag v-if="scope.row.messageType == 2" type="success">通知</el-tag>
      </template>
      <template #status="scope">
        <template v-if="scope.row && scope.row.status >= 0">
          <el-tag v-if="scope.row.status == 0" type="warning">待确认</el-tag>
          <el-tag v-if="scope.row.status == 1" type="success">成功</el-tag>
          <el-tag v-if="scope.row.status == 2" type="danger">失败</el-tag>
        </template>
        <span v-else>-</span>
      </template>
    </TableWithSearchForm>
    <template v-if="sendFormDialogVisible">
      <sendFormDialog v-model="sendFormDialogVisible" @onRefresh="getList" />
    </template>
    <template v-if="singleSendFormDialogVisible">
      <singleSendFormDialog v-model="singleSendFormDialogVisible" @onRefresh="getList" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { onCommonExport } from '@/utils'
import { columns } from './constants'
import { listSmsLog } from '@/apis/sms/send'
import sendFormDialog from '@views/sms/send/sendFormDialog.vue'
import singleSendFormDialog from '@views/sms/send/singleSendFormDialog.vue'

defineOptions({
  name: 'SmsSend'
})

const loading = ref(true)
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/sys/exportSysSmsLogList',
    confirmTitle: '是否确认导出发送短信数据?',
    downloadTitle: '短信发送记录',
    isXlsx: true
  })
}

const sendFormDialogVisible = ref(false)
const onSend = () => {
  sendFormDialogVisible.value = true
}

const singleSendFormDialogVisible = ref(false)
const onSingleSend = () => {
  singleSendFormDialogVisible.value = true
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listSmsLog(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
      if (item.name === 'donetime' && (item?.value?.[0] || item?.value?.[1])) {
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
