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
      :tabsOptions="saleTabStatusOptions"
      :tabActiveName="tabActiveName"
      :tabsData="tabsData"
      :hasExpand="true"
      :showRow="2"
      rowKey="odId"
      layout="total, sizes, prev, next"
      @tabClick="onTabClick"
      @selection-change="onSelectionChange"
      @page-change="onPageChange"
      @size-change="onSizeChange"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['order:afterSale:note']"
          type="primary"
          icon="upload"
          :disabled="selectTableRow.length === 0"
          @click="handleSend"
          >延迟发货短信</el-button
        >
        <el-button
          size="small"
          v-hasPermi="['order:afterSale:batchEditGoods']"
          type="warning"
          icon="editPen"
          :disabled="selectTableRow.length === 0"
          @click="handleBatchEditGoods"
          >批量变更订单商品</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['order:afterSale:export']"
          type="warning"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >订单导出</el-button
        >
      </template>
      <template #odNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleView(scope.row, 'view')">{{ scope.row.odNo }}</span>
      </template>
      <template #deliveryGoodsName="scope">
        <span class="link" @click="handlePreview(scope.row)">{{
          scope.row.deliveryGoodsName
        }}</span>
      </template>

      <template #odStatus="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="odStatus" :scope="scope" />
        <div>
          {{
            scope.row.refundStatus === 0
              ? '供应商退款中'
              : scope.row.refundStatus === 2
                ? '财务退款中'
                : ''
          }}
        </div>
      </template>

      <template #refundStatus="scope">
        <EnumTag :mapping="refundStatusOptionsMapping" name="refundStatus" :scope="scope" />
      </template>
      <template #afterSalesStatus="scope">
        <EnumTag
          :mapping="afterSalesStatusOptionsMapping"
          name="afterSalesStatus"
          :scope="scope"
          :isSpan="true"
        />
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

      <template #afterSalesId="scope">
        <span
          v-if="hasAuth(['order:afterSale:remarkEdit'])"
          class="link"
          @click="handleRemarkView(scope.row, 'edit')"
          >备注记录</span
        >
        <span
          v-else-if="hasAuth(['order:afterSale:remarkView'])"
          style="color: #13ce66; cursor: pointer"
          @click="handleRemarkView(scope.row, 'view')"
          >记录查看</span
        >
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['order:afterSale:view']"
              @click="handleView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon>查看
            </div>
            <div
              class="btn-link"
              v-hasPermi="['order:afterSale:editAddress']"
              @click="handleAddress(scope.row)"
            >
              <el-icon><Edit /></el-icon> 修改地址
            </div>
            <div
              class="btn-link"
              v-hasPermi="['order:afterSale:refund']"
              v-if="
                ![0, 2, 3].includes(scope.row.refundStatus) &&
                scope.row.orderSource !== 5 &&
                scope.row.goodsType !== 1
              "
              @click="handleRefund(scope.row)"
            >
              <el-icon><EditPen /></el-icon> 发起退款
            </div>

            <div
              class="btn-link"
              v-hasPermi="['order:afterSale:editGoods']"
              @click="handleEditGoods(scope.row)"
              v-if="![0, 2, 3].includes(scope.row.refundStatus) && scope.row.goodsType !== 1"
            >
              <el-icon><Edit /></el-icon> 变更订单商品
            </div>

            <div
              class="btn-link"
              v-hasPermi="['order:afterSale:goodsRecord']"
              @click="handleGoodsRecordView(scope.row)"
            >
              <el-icon><Edit /></el-icon> 商品变更记录
            </div>
          </template>
        </el-dropdown>
      </template>
    </TabTable>

    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        :type="type"
      />
    </template>

    <template v-if="delaySendSmsFormDialogVisible">
      <delaySendSmsFormDialog
        v-model="delaySendSmsFormDialogVisible"
        @onRefresh="onRefresh"
        :data="delaySendSmsFormDialogData"
      />
    </template>
    <template v-if="refundResonFormDialogVisible">
      <refundResonFormDialog
        v-model="refundResonFormDialogVisible"
        @onRefresh="onRefresh"
        :data="refundResonFormDialogData"
      />
    </template>

    <template v-if="addressFormDialogVisible">
      <addressFormDialog
        v-model="addressFormDialogVisible"
        :data="addressFormDialogData"
        @onRefresh="onRefresh"
        :submitApi="updateAddress"
      />
    </template>

    <template v-if="remarkFormDialogVisible">
      <remarkFormDialog
        v-model="remarkFormDialogVisible"
        :data="remarkFormDialogData"
        @onRefresh="onRefresh"
        :type="remarkFormType"
      />
    </template>

    <template v-if="weixinGoodsDetailPreviewDialogVisible">
      <weixinGoodsDetailPreviewDialog
        v-model="weixinGoodsDetailPreviewDialogVisible"
        :data="weixinGoodsDetailPreviewDialogData"
        detailImgStr="goodsDetailUrl"
        moreImgsrc="goodsRollUrl"
      />
    </template>
    <template v-if="changeGoodsFormDialogVisible">
      <changeGoodsFormDialog
        v-model="changeGoodsFormDialogVisible"
        :data="changeGoodsFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="goodsRecordDrawerVisible">
      <goodsRecordDrawer v-model="goodsRecordDrawerVisible" :data="goodsRecordDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated, computed } from 'vue'
import { columns } from './constants'
import {
  orderStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  afterSalesStatusOptionsMapping,
  queryOrderDetailInfoById,
  sendStatusOptionsMapping,
  saleTabStatusOptions
} from '@/apis/order/order'
import {
  queryAfterSalesGoodsOrderList,
  queryAfterSalesDetailList,
  updateAddress,
  queryAfterSalesInfo,
  queryOrderServeStatusCount
} from '@/apis/order/afterSale'
import {
  queryOldInfo,
  batchCheckOrderGoods,
  batchOrderGoodsInfo
} from '@/apis/project/deliveryOrder'
import { getGoods } from '@/apis/goods/goods'
import { onCommonExport } from '@/utils'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import delaySendSmsFormDialog from '@views/order/afterSale/delaySendSmsFormDialog.vue'
import refundResonFormDialog from '@views/order/afterSale/refundResonFormDialog.vue'
import addressFormDialog from '@/views/project/components/addressFormDialog.vue'
import remarkFormDialog from '@views/order/afterSale/remarkFormDialog.vue'
import weixinGoodsDetailPreviewDialog from '@views/components/weixinGoodsDetailPreviewDialog.vue'
import changeGoodsFormDialog from '@views/components/changeGoodsFormDialog.vue'
import goodsRecordDrawer from '@views/components/goodsRecordDrawer.vue'
import { getOrderYearTimeObj } from '@/utils'
import useAuthStore from '@/stores/useAuthStore'
const userStore = useAuthStore()
const hasAuth = (value) => {
  const permissions = userStore.user?.perms || []
  return permissions.some((permission) => value.includes(permission))
}
defineOptions({
  name: 'AfterSaleOrder'
})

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
  pageSize: 10
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})
const tabActiveName = ref('allCount')
const cancleRef = ref({})
const tabsData = ref({})

const onTabClick = (tab) => {
  const _filter = saleTabStatusOptions.find((item) => item.name === tab.paneName)
  pagination = {
    pageNum: 1,
    pageSize: 10,
    afterSalesStatus: _filter.value !== '' ? _filter.value : undefined,
    currentCursor: undefined,
    pageDirectionStatus: undefined
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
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
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const weixinGoodsDetailPreviewDialogVisible = ref(false)
const weixinGoodsDetailPreviewDialogData = ref()
const handlePreview = (row) => {
  const goodsId = row.goodsId
  if (goodsId) {
    getGoods(goodsId).then((response) => {
      weixinGoodsDetailPreviewDialogData.value = response.data
      weixinGoodsDetailPreviewDialogVisible.value = true
    })
  }
}
// 商品变更记录
const goodsRecordDrawerVisible = ref(false)
const goodsRecordDrawerData = ref()
const handleGoodsRecordView = (row) => {
  goodsRecordDrawerData.value = {
    ...row,
    subtitle: row.odNo
  }
  goodsRecordDrawerVisible.value = true
}
// 批量变更订单商品
const changeGoodsFormDialogVisible = ref(false)
const changeGoodsFormDialogData = ref({})
const handleBatchEditGoods = () => {
  const _ids = selectTableRow.value.map((item) => item.odId)
  batchCheckOrderGoods(_ids).then((response) => {
    if (response.resCode == '200') {
      batchOrderGoodsInfo(_ids).then((response) => {
        if (response.resCode == '200') {
          changeGoodsFormDialogData.value = {
            ...response.data,
            subtitle: selectTableRow.value[0]?.odNo,
            isBatch: true,
            odIdList: _ids
          }
          changeGoodsFormDialogVisible.value = true
        }
      })
    }
  })
}
// 变更订单商品操作按钮
const handleEditGoods = (row) => {
  queryOldInfo(row.odId).then((response) => {
    if (response.resCode === '200') {
      changeGoodsFormDialogData.value = {
        ...response.data,
        isBatch: false
      }
      changeGoodsFormDialogVisible.value = true
    }
  })
}
/** 查看备注按钮操作 */
const remarkFormDialogVisible = ref(false)
const remarkFormType = ref()
const remarkFormDialogData = ref()
const handleRemarkView = (row, _type) => {
  queryAfterSalesInfo(row.odId).then((response) => {
    remarkFormDialogData.value = {
      ...response.data,
      afterSalesDetailList: response.data?.afterSalesDetailList || [],
      odId: row.odId
    }
    remarkFormType.value = _type
    remarkFormDialogVisible.value = true
  })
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
/** 修改地址按钮操作 */
const addressFormDialogVisible = ref(false)
const addressFormDialogData = ref()
const handleAddress = (row) => {
  addressFormDialogData.value = {
    orderId: row.orderId,
    name: row.name,
    mobile: row.mobile,
    address: row.address,
    subtitle: row.odNo
  }

  addressFormDialogVisible.value = true
}
/** 发起退款按钮操作 */
const refundResonFormDialogVisible = ref(false)
const refundResonFormDialogData = ref()
const handleRefund = (row) => {
  refundResonFormDialogData.value = {
    odId: row.odId,
    orderRefundId: row.orderRefundId
  }

  refundResonFormDialogVisible.value = true
}

const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.afterSalesStatus = pagination.afterSalesStatus
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    isXlsx: true,
    queryParams,
    url: '/admin/orderExport/exportAfterSalesGoodsOrderList',
    confirmTitle: '是否确认导出所有订单售后的数据?',
    downloadTitle: '订单售后列表'
  })
}
const delaySendSmsFormDialogVisible = ref(false)
const delaySendSmsFormDialogData = ref()
const handleSend = () => {
  delaySendSmsFormDialogData.value = {
    odIdList: selectTableRow.value.map((item) => item.odId)
  }
  delaySendSmsFormDialogVisible.value = true
}
const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.afterSalesStatus = pagination.afterSalesStatus
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  if (!isNotNeedFetch) onRefresh()
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (item.name === 'afterSalesTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startAfterSalesTime = item?.value[0]
        searchParams.endAfterSalesTime = item?.value[1]
        delete searchParams.afterSalesTime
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
const getTotal = () => {
  queryOrderServeStatusCount().then((response) => {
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
  queryAfterSalesGoodsOrderList(Object.assign({}, paginationOther, queryParams)).then(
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
const getAfterSaleTypeData = () => {
  queryAfterSalesDetailList().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'afterSalesContent')
    const _options = response.data.map((item) => ({
      label: item.afterSalesContent,
      value: item.afterSalesContent
    }))
    baseColumns[_index].options = _options
  })
}
onMounted(() => {
  getAfterSaleTypeData()
})

onActivated(() => {
  onRefresh()
})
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
