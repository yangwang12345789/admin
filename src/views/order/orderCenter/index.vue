<template>
  <PageWrapLayout class="order_wrap">
    <TabTable
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tabsOptions="pendingTabStatusOptions"
      :tabActiveName="tabActiveName"
      :tabsData="tabsData"
      :hasExpand="true"
      :showRow="2"
      label-width="120px"
      ref="tableRef"
      rowKey="odId"
      layout="total, sizes, prev, next"
      @page-change="onPageChange"
      @tabClick="onTabClick"
      @size-change="sizeChange"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <div class="btn-row">
          <el-button
            v-hasPermi="['order:order:batchSend']"
            type="primary"
            icon="upload"
            @click="handleImport('batchSend')"
            size="small"
            >批量发货</el-button
          >
          <el-button
            v-hasPermi="['order:order:againSend']"
            type="primary"
            icon="upload"
            @click="handleImport('batchAgainSend')"
            size="small"
            >批量补发</el-button
          >
          <el-button
            size="small"
            v-hasPermi="['order:order:import']"
            type="primary"
            icon="upload"
            @click="handleOutImport('outside')"
            >外部订单导入</el-button
          >

          <el-button
            size="small"
            v-hasPermi="['order:order:sale']"
            type="primary"
            icon="upload"
            @click="handleOutImport('sale')"
            >科力普订单导入</el-button
          >

          <el-button
            size="small"
            v-hasPermi="['order:order:export']"
            type="warning"
            icon="download"
            @click="handleExport"
            :loading="exportLoading"
            :disabled="exportLoading"
            >订单导出</el-button
          >
        </div>
      </template>
      <template #odNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleView(scope.row, 'view')">{{ scope.row.odNo }}</span>
      </template>

      <template #odStatus="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="odStatus" :scope="scope" />
      </template>
      <template #orderSource="scope">
        <EnumTag :mapping="orderSourceOptionsMapping" name="orderSource" :scope="scope" />
      </template>
      <template #refundStatus="scope">
        <EnumTag :mapping="refundStatusOptionsMapping" name="refundStatus" :scope="scope" />
      </template>
      <template #auditPayStatus="scope">
        <EnumTag :mapping="auditPayStatusOptionsMapping" name="auditPayStatus" :scope="scope" />
      </template>
      <template #sendStatus="scope">
        <EnumTag :mapping="sendStatusOptionsMapping" name="sendStatus" :scope="scope" />
      </template>

      <template #accountType="scope">
        <EnumTag
          :mapping="accountTypeOptionsMapping"
          name="accountType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['order:order:view']"
              @click="handleView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon>查看
            </div>

            <div
              v-hasPermi="['order:order:send']"
              v-if="[1].includes(scope.row.odStatus)"
              class="btn-link"
              @click="handleView(scope.row, 'send')"
            >
              <el-icon><edit /></el-icon> 发货
            </div>
            <div
              v-hasPermi="['order:order:againSend']"
              v-if="[2].includes(scope.row.odStatus)"
              class="btn-link"
              @click="handleView(scope.row, 'againSend')"
            >
              <el-icon><editPen /></el-icon> 补发
            </div>
          </template>
        </el-dropdown></template
      >
    </TabTable>
    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        ref="orderCompleteDetailDrawerDataRef"
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        :type="type"
        @onSubmit="onSubmitLogic"
      />
    </template>
    <batchSendOrderButton
      ref="batchSendOrderButtonRef"
      class="margin-right-12"
      @onSuccess="
        () => {
          onRefresh()
          orderCompleteDetailDrawerVisible = false
        }
      "
      :type="type"
      :isBatch="isBatchSendOrder"
      :successText="isBatchSendOrder ? '导入成功' : type === 'send' ? '发货成功' : '补发成功'"
      :submitApi="
        isBatchSendOrder
          ? type === 'batchSend'
            ? batchOrderSend
            : batchAgainOrderSend
          : type === 'send'
            ? orderSend
            : againSendOrder
      "
      :checkApi="
        isBatchSendOrder
          ? type === 'batchSend'
            ? batchOrderSendCheck
            : batchAgainSendOrderCheck
          : type === 'send'
            ? orderSendCheck
            : ''
      "
      :paramsData="paramsData"
    >
    </batchSendOrderButton>

    <template v-if="importFileVisible">
      <importFile
        ref="importFileRef"
        v-model="importFileVisible"
        @onSubmit="submitImport"
        :title="importType === 'outside' ? '外部订单导入' : '科力普订单导入'"
      >
        <template #download v-if="importType === 'outside'">
          <div class="link">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
        </template>
      </importFile>
    </template>
  </PageWrapLayout>
</template>

<script setup>
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import {
  queryWaitSendGoodsOrderList,
  orderSend,
  batchOrderSend,
  orderSendCheck,
  batchOrderSendCheck,
  keLiPuImportOrder,
  outSideImportOrder,
  againSendOrder,
  batchAgainSendOrderCheck,
  batchAgainOrderSend,
  queryWaitOrderCount
} from '@/apis/order/orderCenter'
import { showMessage } from '@/utils'
import {
  queryOrderDetailInfoById,
  orderStatusOptionsMapping,
  orderSourceOptionsMapping,
  auditPayStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  sendStatusOptionsMapping,
  pendingTabStatusOptions
} from '@/apis/order/order'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { ref, reactive, nextTick, onActivated } from 'vue'
import { onCommonExport } from '@/utils'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import batchSendOrderButton from '@/views/components/batchSendOrderButton.vue'
import importFile from '@views/components/importFile.vue'
import { ElMessage } from 'element-plus'
import { columns } from './constants'
import { getOrderYearTimeObj } from '@/utils'

const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=外部订单导入模板.xls'

defineOptions({
  name: 'OrderCenter'
})
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

let pagination = ref({
  pageNum: 1,
  currentCursor: undefined,
  pageDirectionStatus: undefined, //翻页方向 1-下一页 2-上一页
  pageSize: 10,
  queryWaitStatus: 2
})
const searchFormRules = reactive({})
const tabActiveName = ref('waitCount')
const cancleRef = ref({})
const tabsData = ref({})

const onTabClick = (tab) => {
  const _filter = pendingTabStatusOptions.find((item) => item.name === tab.paneName)
  pagination.value = {
    pageNum: 1,
    pageSize: 10,
    queryWaitStatus: _filter.value !== '' ? _filter.value : undefined,
    currentCursor: undefined,
    pageDirectionStatus: undefined
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  onRefresh()
}

const sizeChange = (val) => {
  pagination.value.pageSize = val
  onRefresh()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
}
const pageCursor = ref()
const onPrevClick = (v) => {
  console.log('>>> onPrevClick', v)
  pagination.value.pageDirectionStatus = 2
  pagination.value.currentCursor = pageCursor.value.prevCursor
  onRefresh()
}

const onNextClick = (v) => {
  console.log('>>> onNextClick', v)
  pagination.value.pageDirectionStatus = 1
  pagination.value.currentCursor = pageCursor.value.nextCursor
  onRefresh()
}
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (Array.isArray(item.value) && item.value.length > 0) {
        searchParams[item.name] = item.value.join(',')
      } else if (Array.isArray(item.value) && item.value.length === 0) {
        searchParams[item.name] = undefined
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
const tableRef = ref()

const onRefresh = () => {
  getList()
  getTotal()
}

const reset = () => {
  pagination.value.pageNum = 1
  pagination.value.pageSize = 10
  pagination.value.queryWaitStatus = pagination.value.queryWaitStatus
  pagination.value.currentCursor = undefined
  pagination.value.pageDirectionStatus = undefined

  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  onRefresh()
}

const onSubmit = () => {
  pagination.value.pageNum = 1
  pagination.value.currentCursor = undefined
  pagination.value.pageDirectionStatus = undefined
  onRefresh()
}

/** 查看订单按钮操作 */
const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()
const type = ref()
const handleView = (row, operationType) => {
  type.value = operationType
  queryOrderDetailInfoById(row.odId).then((response) => {
    if (response.resCode === '200') {
      const _data = response.data

      orderCompleteDetailDrawerData.value = _data
      orderCompleteDetailDrawerVisible.value = true
    }
  })
}

const batchSendOrderButtonRef = ref()
const paramsData = ref()
const isBatchSendOrder = ref(false)

const handleImport = (v) => {
  isBatchSendOrder.value = true
  type.value = v
  nextTick(() => {
    batchSendOrderButtonRef.value?.onBatchSendOrder()
  })
}
// 发货&&补发
const orderCompleteDetailDrawerDataRef = ref()
const onSubmitLogic = (formData) => {
  const data = {
    odId: formData.odId,
    logisticsList: formData.logisticsList
  }

  paramsData.value = data
  isBatchSendOrder.value = false
  nextTick(() => {
    orderCompleteDetailDrawerDataRef.value?.setLoading(false)
    batchSendOrderButtonRef.value.onSingleSendOrder()
  })
}

const importFileVisible = ref(false)
const importType = ref()
const handleOutImport = (_type) => {
  importType.value = _type
  nextTick(() => {
    importFileVisible.value = true
  })
}
const importFileRef = ref()
const submitImport = (res) => {
  if (!res) {
    ElMessage.error('请选择导入文件')
    return
  }
  importFileRef.value.setLoading(false)

  let label = '导入'
  let func = importType.value === 'outside' ? outSideImportOrder : keLiPuImportOrder
  const formData = new FormData()
  formData.append('file', res)
  func(formData).then((response) => {
    if (response.resCode === '200') {
      onRefresh()
      importFileRef.value?.close()
      showMessage(label, response.data)
    }
  })
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.queryWaitStatus = pagination.value.queryWaitStatus
  console.log('queryParams', queryParams)
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/orderExport/exportWaitSendGoodsOrderList',
    confirmTitle: '是否确认导出所有发货订单数据项?',
    downloadTitle: '发货订单列表',
    isXlsx: true
  })
}

const getTotal = () => {
  queryWaitOrderCount().then((response) => {
    if (response.resCode === '200') {
      tabsData.value = response.data
    }
  })
}

const getList = () => {
  loading.value = true
  const queryParmas = getFormParams()
  const { pageNum, ...paginationOther } = pagination.value

  queryWaitSendGoodsOrderList(Object.assign({}, queryParmas, paginationOther), cancleRef).then(
    (response) => {
      const { list: listData, totalCount, ...other } = response.data

      list.value = listData || []
      total.value = totalCount || 0
      pageCursor.value = other
      loading.value = false
    }
  )
}

onActivated(() => {
  onRefresh()
})
</script>
