<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="130px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tabsOptions="taibaoTabStatusOptions"
      :tabActiveName="tabActiveName"
      @tabClick="onTabClick"
      :hasExpand="true"
      :tabsData="tabsData"
      rowKey="id"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          v-hasPermi="['order:taibaoOrder:batchPush']"
          type="primary"
          icon="help"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="onPushAgain"
          >批量推送</el-button
        >
        <el-button
          v-hasPermi="['order:taibaoOrder:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #convertOrderStatus="scope">
        <EnumTag
          :mapping="taibaoTabStatusOptionsMapping"
          name="convertOrderStatus"
          :scope="scope"
        />
      </template>

      <template #sendStatus="scope">
        <template v-if="scope.row && scope.row.sendStatus !== 0 && scope.row.sendStatus !== null">
          <el-tag
            :type="
              sendStatusOptionsMapping.get(+scope.row.sendStatus.toString().split(',')[0])?.type
            "
            >{{
              sendStatusOptionsMapping.get(+scope.row.sendStatus.toString().split(',')[0])?.label
            }}</el-tag
          >
        </template>
        <span v-else>-</span>
      </template>

      <template #pushStatus="scope">
        <EnumTag :mapping="taiBaoPushStatusListOptionsMapping" name="pushStatus" :scope="scope" />
      </template>

      <template #latestPushStatus="scope">
        <EnumTag :mapping="taiBaoLastPushStatusMapping" name="latestPushStatus" :scope="scope" />
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            class="no-margin"
            v-hasPermi="['order:taibaoOrder:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleView(scope.row)"
            >查看</el-button
          >

          <el-button
            class="no-margin"
            v-hasPermi="['order:taibaoOrder:logView']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleLogView(scope.row)"
            >推送记录</el-button
          >
        </div>
      </template>
    </TabTable>

    <template v-if="redeemOrderDetailDialogVisible">
      <redeemOrderDetailDialog
        v-model="redeemOrderDetailDialogVisible"
        :orderId="redeemOrderDetailDialogData.orderId"
        :data="redeemOrderDetailDialogData"
      />
    </template>
    <template v-if="pushTableLogDialogVisible">
      <pushTableLogDialog
        v-model="pushTableLogDialogVisible"
        :dakaId="pushTableLogDialogData.dakaId"
        :data="pushTableLogDialogData"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { showMessage, onCommonExport } from '@/utils'
import {
  sendStatusOptionsMapping,
  taiBaoPushStatusListOptionsMapping,
  taiBaoLastPushStatusMapping,
  taibaoTabStatusOptions,
  taibaoTabStatusOptionsMapping
} from '@/apis/order/order'
import {
  queryDaKaOrderLogisticsPushList,
  batchPushDaKaOrderLogistics,
  queryOrderPushDakaStatusCount
} from '@/apis/order/taibaoOrder'
import redeemOrderDetailDialog from '@views/order/redeemOrder/redeemOrderDetailDialog.vue'
import pushTableLogDialog from '@views/order/taibaoOrder/pushTableLogDialog.vue'
import { ElMessageBox } from 'element-plus'

defineOptions({
  name: 'TaibaoOrder'
})

const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10
}
let pagination = reactive(initParmas)
const tabActiveName = ref('allCount')
const searchFormRules = reactive({})

const cancleRef = ref({})
const onTabClick = (tab) => {
  tableRef.value?.clearSelection()
  selectTableRow.value = []
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = taibaoTabStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.convertOrderStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.convertOrderStatus = +_filter.value
  }

  onRefresh()
}
let selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  onRefresh()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  onRefresh()
}
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()

  queryParams.convertOrderStatus = pagination.convertOrderStatus
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    isXlsx: true,
    url: `/admin/daKaOrderLogisticsPush/exportOrderPushDakaList`,
    confirmTitle: '是否确认导出太保科技订单报表数据?',
    downloadTitle: '太保科技订单报表明细'
  })
}
const onPushAgain = () => {
  const ids = selectTableRow.value.map((item) => item.id)

  let title = '是否批量推送选中订单'
  ElMessageBox.confirm(title, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
    batchPushDaKaOrderLogistics({ idList: ids }).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        showMessage('推送', response.data)
      }
    })
  })
}

/** 查看订单按钮操作 */
const redeemOrderDetailDialogVisible = ref(false)
const redeemOrderDetailDialogData = ref()
const handleView = (row) => {
  redeemOrderDetailDialogData.value = row
  redeemOrderDetailDialogVisible.value = true
}

const pushTableLogDialogVisible = ref(false)
const pushTableLogDialogData = ref()
const handleLogView = (row) => {
  pushTableLogDialogData.value = row
  pushTableLogDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.convertOrderStatus = pagination.convertOrderStatus
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  queryDaKaOrderLogisticsPushList(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
      console.log('getList加载完了')
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value[0]
        searchParams.endCreateTime = item?.value[1]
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
const tabsData = ref()
const getTotal = () => {
  queryOrderPushDakaStatusCount().then((response) => {
    if (response.resCode === '200') {
      tabsData.value = response.data
    }
  })
}
onActivated(() => {
  onRefresh()
})
console.log('>>> baseColumns', baseColumns)
</script>

<style scoped lang="scss">
.ell {
  width: 190px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
