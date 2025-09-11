<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="100px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :hasExpand="true"
      :showRow="2"
      rowKey="logisticsId"
      layout="total, sizes, prev, next"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      :tabsOptions="logisticTabssOrderOptions"
      @tabClick="onTabClick"
      @page-change="onPageChange"
      @size-change="onSizeChange"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <div class="btn-row">
          <el-button
            size="small"
            v-hasPermi="['order:logisticsOrder:receipt']"
            type="primary"
            icon="circle-check"
            @click="handleBatchReceipt"
            >筛选后批量签收</el-button
          >
          <el-button
            size="small"
            v-hasPermi="['order:logisticsOrder:search']"
            type="primary"
            icon="circle-check"
            @click="handleNormalOrderList"
            >批量查询物流</el-button
          >
          <el-button
            type="warning"
            v-hasPermi="['order:logisticsOrder:export']"
            icon="download"
            @click="handleExport"
            size="small"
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

      <template #refundStatus="scope">
        <EnumTag :mapping="refundStatusOptionsMapping" name="refundStatus" :scope="scope" />
      </template>

      <template #accountType="scope">
        <EnumTag
          :mapping="accountTypeOptionsMapping"
          name="accountType"
          :scope="scope"
          :isSpan="true"
        />
      </template>

      <template #sendStatus="scope">
        <EnumTag :mapping="sendStatusOptionsMapping" name="sendStatus" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['order:logisticsOrder:view']"
              @click="handleView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon>查看
            </div>
            <div
              v-hasPermi="['order:logisticsOrder:viewLOg']"
              class="btn-link"
              v-show="scope.row.logisticsId"
              @click="handleLogisticsView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon>查看物流
            </div>
            <div
              v-hasPermi="['order:logisticsOrder:againSend']"
              v-if="[2, 3, 4].includes(scope.row.odStatus)"
              class="btn-link"
              @click="handleView(scope.row, 'againSend')"
            >
              <el-icon><edit /></el-icon>修改物流
            </div>

            <div
              v-hasPermi="['order:logisticsOrder:receipt']"
              v-if="[1, 2].includes(scope.row.sendStatus)"
              class="btn-link"
              @click="handleReceiptLogistics(scope.row)"
            >
              <el-icon><edit /></el-icon>物流签收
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
    <template v-if="logisticsDetailVisible">
      <logisticsViewDialog
        v-model="logisticsDetailVisible"
        :data="logisticsDetailData"
        type="viewLog"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  logisticTabssOrderOptions,
  orderStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  queryOrderDetailInfoById,
  sendStatusOptionsMapping
} from '@/apis/order/order'
import { onCommonExport } from '@/utils'
import {
  queryLogisticsGoodsOrderList,
  updateOrderSend,
  receiptLogistics,
  batchLogisticsReceipt,
  queryOrderLogisticsStatusCount,
  batchQueryLogistics
} from '@/apis/order/logisticsOrder'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import { queryLogisticsInfo } from '@/apis/common'
import logisticsViewDialog from '@/views/project/components/logisticsViewDialog.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import isEmpty from 'lodash/isEmpty'
import { getOrderYearTimeObj } from '@/utils'

defineOptions({
  name: 'LogisticsOrder'
})
const tabActiveName = ref('noStateCount')
const cancleRef = ref({})
const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  currentCursor: undefined,
  pageDirectionStatus: undefined, //翻页方向 1-下一页 2-上一页
  pageSize: 10,
  querySendStatus: 1
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})

const onSizeChange = (val) => {
  pagination.pageSize = val
  onRefresh()
}
const onPageChange = (val) => {
  pagination.pageNum = val
}
const pageCursor = ref()
const onPrevClick = (v) => {
  console.log('>>> onPrevClick', v)
  pagination.pageDirectionStatus = 2
  pagination.currentCursor = pageCursor.value.prevCursor
  onRefresh()
}

const onNextClick = (v) => {
  console.log('>>> onNextClick', v)
  pagination.pageDirectionStatus = 1
  pagination.currentCursor = pageCursor.value.nextCursor
  onRefresh()
}
const onRefresh = () => {
  getTotal()
  getList()
}
const onTabClick = (tab) => {
  const _filter = logisticTabssOrderOptions.find((item) => item.name === tab.paneName)
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.querySendStatus = _filter.value !== '' ? _filter.value : undefined
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined

  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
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
const logisticsDetailVisible = ref(false)
const logisticsDetailData = ref()
const handleLogisticsView = (row) => {
  queryLogisticsInfo({ id: row.logisticsId, mobile: row.mobile }).then((response) => {
    if (response.resCode == '200') {
      logisticsDetailData.value = isEmpty(response.data)
        ? {
            list: [],
            subtitle: row.odNo
          }
        : {
            ...response.data,
            subtitle: row.odNo
          }
      logisticsDetailVisible.value = true
    }
  })
}
// 修改物流
const orderCompleteDetailDrawerDataRef = ref()
const onSubmitLogic = (formData) => {
  const data = {
    odId: formData.odId,
    logisticsList: formData.logisticsList
  }

  updateOrderSend(data).then((response) => {
    orderCompleteDetailDrawerDataRef.value?.setLoading(false)
    if (response.resCode === '200') {
      ElMessage.success('修改物流成功')
      orderCompleteDetailDrawerDataRef.value?.close()
      onRefresh()
    }
  })
}
/** 物流签收按钮操作 */
const handleReceiptLogistics = (row) => {
  ElMessageBox.prompt(row.odNo, '是否确认签收该物流', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入签收备注',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      logisticsId: row.logisticsId,
      operateRemark: value
    }
    receiptLogistics(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('物流签收成功')
        onRefresh()
      }
    })
  })
}
/** 批量物流签收按钮操作 */
const handleBatchReceipt = () => {
  const queryParams = getFormParams()
  queryParams.querySendStatus = pagination.querySendStatus

  let msg = '筛选后批量签收   '

  ElMessageBox.prompt('', msg, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入签收备注',
    inputType: 'textarea'
  }).then(({ value }) => {
    queryParams.operateRemark = value
    batchLogisticsReceipt(queryParams).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('批量签收成功')
        onRefresh()
      }
    })
  })
}
// 批量查询物流
const handleNormalOrderList = () => {
  const queryParams = getFormParams()
  queryParams.querySendStatus = pagination.querySendStatus

  ElMessageBox.confirm('是否确认批量查询物流?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchQueryLogistics(queryParams).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('批量查询成功')
      }
    })
  })
}

const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.querySendStatus = pagination.querySendStatus

  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  if (!isNotNeedFetch) onRefresh()
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.querySendStatus = pagination.querySendStatus
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/orderExport/exportLogisticsGoodsOrderList',
    confirmTitle: '是否确认导出所有物流订单数据项?',
    downloadTitle: '物流订单列表',
    isXlsx: true
  })
}
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (item.name === 'sendTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startDeliveryTime = item?.value[0]
        searchParams.endDeliveryTime = item?.value[1]
        delete searchParams.sendTime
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

const tabsData = ref({})
const getTotal = () => {
  queryOrderLogisticsStatusCount().then((response) => {
    if (response.resCode === '200') {
      tabsData.value = response.data
    }
  })
}

const onSubmit = () => {
  pagination.pageNum = 1
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  const { pageNum, ...paginationOther } = pagination

  queryLogisticsGoodsOrderList(Object.assign({}, paginationOther, queryParams, { cancleRef })).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        const { list: listData, totalCount, ...other } = response.data

        list.value = listData || []
        total.value = totalCount || 0
        pageCursor.value = other
        console.log('getList加载完了')
      }
    }
  )
}

onActivated(() => {
  onRefresh()
})
</script>
