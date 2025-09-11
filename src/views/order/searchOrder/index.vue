<template>
  <PageWrapLayout>
    <TableWithSearchForm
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
      layout="total, sizes, prev, next"
      @page-change="onPageChange"
      @size-change="onSizeChange"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          v-hasPermi="['order:searchOrder:export']"
          type="warning"
          icon="download"
          size="small"
          @click="onExport"
          >筛选后批量导出</el-button
        >
      </template>
      <template #odNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleView(scope.row, 'view')">{{ scope.row.odNo }}</span>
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
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #operation="scope">
        <div
          class="link"
          @click="handleView(scope.row, 'view')"
          v-hasPermi="['order:searchOrder:view']"
        >
          查看
        </div>
      </template>
    </TableWithSearchForm>

    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        ref="orderCompleteDetailDrawerDataRef"
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        type="view"
      />
    </template>

    <template v-if="exportExcelDialogVisible">
      <ExportExcelDialog
        v-model="exportExcelDialogVisible"
        :fetchApi="getOrderQueryCanExportFiled"
        :queryParams="queryParams"
        exportUrl="/admin/orderExport/exportGoodsOrderList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { queryGoodsOrderList, getOrderQueryCanExportFiled } from '@/apis/order/searchOrder'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import {
  queryOrderDetailInfoById,
  orderStatusOptionsMapping,
  orderSourceOptionsMapping,
  auditPayStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  afterSalesStatusOptionsMapping,
  sendStatusOptionsMapping
} from '@/apis/order/order'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import { getOrderYearTimeObj } from '@/utils'

defineOptions({
  name: 'SearchOrder'
})

const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10,
  currentCursor: undefined,
  pageDirectionStatus: undefined //翻页方向 1-下一页 2-上一页
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})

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
const exportExcelDialogVisible = ref(false)
const queryParams = ref({})
const onExport = () => {
  queryParams.value = getFormParams()
  exportExcelDialogVisible.value = true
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

const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  pagination.pageNum = 1
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined

  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  const { pageNum, ...paginationOther } = pagination

  queryGoodsOrderList(Object.assign({}, paginationOther, queryParams)).then((response) => {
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

onActivated(() => {
  getList()
})
console.log('>>> baseColumns', baseColumns)
</script>
