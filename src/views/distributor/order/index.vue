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
      layout="total, sizes, prev, next"
      :tabsOptions="convertOrderStatusOptions"
      :tabActiveName="tabActiveName"
      :tabsData="tabsData"
      @tabClick="onTabClick"
      @onSelectAutoList="onSelectAutoList"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          v-hasPermi="['distributor:order:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #orderNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleOrderListView(scope.row, 'view')">{{
          scope.row.orderNo
        }}</span>
      </template>

      <template #convertOrderStatus="scope">
        <EnumTag
          :mapping="convertOrderStatusOptionsMapping"
          name="convertOrderStatus"
          :scope="scope"
        />
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            class="no-margin"
            v-hasPermi="['distributor:order:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleOrderListView(scope.row)"
            >查看</el-button
          >
        </div>
      </template>
    </TabTable>

    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        ref="orderCompleteDetailDrawerDataRef"
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        type="view"
      />
    </template>

    <template v-if="redeemOrderDetailDialogVisible">
      <redeemOrderDetailDialog
        v-model="redeemOrderDetailDialogVisible"
        :orderId="redeemOrderDetailDialogData.orderId"
        :data="redeemOrderDetailDialogData"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { getOrderYearTimeObj, onCommonExport } from '@/utils'
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { queryOrderList, queryOrderStatusCount } from '@/apis/distributor/distributor'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import {
  queryOrderDetailInfoById,
  orderSourceOptionsMapping,
  auditPayStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  afterSalesStatusOptionsMapping,
  convertOrderStatusOptions,
  convertOrderStatusOptionsMapping
} from '@/apis/order/order'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import redeemOrderDetailDialog from '@views/order/redeemOrder/redeemOrderDetailDialog.vue'

defineOptions({
  name: 'DistributorOrder'
})

const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
const tabActiveName = ref('allCount')
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10,
  currentCursor: undefined,
  pageDirectionStatus: undefined //翻页方向 1-下一页 2-上一页
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})
const cancleRef = ref({})
const onTabClick = (tab) => {
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = convertOrderStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.convertOrderStatus = undefined
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.convertOrderStatus = +_filter.value
  }

  onRefresh()
}

const onRefresh = () => {
  getTotal()
  getList()
}
const onSelectAutoList = (name, v, type) => {
  if (name === 'salesName') {
    if (type === 'select') {
      pagination.salesId = v
    } else {
      pagination.salesId = undefined
    }
  }
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
}
const pageCursor = ref()
const onPrevClick = (v) => {
  console.log('>>> onPrevClick', v)
  pagination.pageDirectionStatus = 2
  pagination.currentCursor = pageCursor.value.prevCursor
  getList()
}

const onNextClick = (v) => {
  console.log('>>> onNextClick', v)
  pagination.pageDirectionStatus = 1
  pagination.currentCursor = pageCursor.value.nextCursor
  getList()
}

const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.convertOrderStatus = pagination.convertOrderStatus
  queryParams.salesId = pagination.salesId

  exportLoading.value = true
  onCommonExport({
    isXlsx: true,
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: `/admin/distributorOrder/exportMallOrderList`,
    confirmTitle: '是否确认导出分销商订单报表数据?',
    downloadTitle: '分销商订单报表明细'
  })
}
/** 查看订单按钮操作 */
const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()

const handleView = (row) => {
  queryOrderDetailInfoById(row.odId).then((response) => {
    if (response.resCode === '200') {
      const _data = response.data

      orderCompleteDetailDrawerData.value = _data
      orderCompleteDetailDrawerVisible.value = true
    }
  })
}

/** 查看订单按钮操作 */
const redeemOrderDetailDialogVisible = ref(false)
const redeemOrderDetailDialogData = ref()
const handleOrderListView = (row) => {
  redeemOrderDetailDialogData.value = row
  redeemOrderDetailDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.salesId = undefined
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  pagination.convertOrderStatus = pagination.convertOrderStatus

  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  if (!isNotNeedFetch) {
    onRefresh()
  }
}

const onSubmit = () => {
  // 后端要求 回到第一页
  pagination.pageNum = 1
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  const { pageNum, ...paginationOther } = pagination

  queryOrderList(Object.assign({}, paginationOther, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      const { list: listData, totalCount, ...other } = response.data

      list.value = listData || []
      total.value = totalCount || 0
      pageCursor.value = other
    }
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
      } else if (item.name === 'deliveryTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startDeliveryTime = item?.value[0]
        searchParams.endDeliveryTime = item?.value[1]
        delete searchParams.deliveryTime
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
const tabsData = ref()
const getTotal = () => {
  queryOrderStatusCount().then((response) => {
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
