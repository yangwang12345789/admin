<template>
  <PageWrapLayout class="order_wrap">
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tabsOptions="convertOrderStatusOptions"
      :tabActiveName="tabActiveName"
      :tabsData="tabsData"
      :hasExpand="true"
      :showRow="2"
      :showExpand="false"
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
        <el-button
          size="small"
          v-hasPermi="['coffeemini:order:export']"
          type="warning"
          icon="download"
          @click="onExport"
          >订单导出</el-button
        >
      </template>
      <template #orderNo="scope">
        <div class="link" @click="handleView(scope.row, 'view')">
          {{ scope.row.orderNo }}
        </div>
      </template>

      <template #orderStatus="scope">
        <EnumTag
          :mapping="newConvertOrderStatusOptionsMapping"
          name="orderStatus"
          :scope="scope"
        />
      </template>
      <template #orderSource="scope">
        <EnumTag :mapping="orderSourceOptionsMapping" name="orderSource" :scope="scope" />
      </template>
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            class="no-margin"
            v-hasPermi="['coffeemini:order:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleView(scope.row)"
            >查看</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>

    <template v-if="redeemOrderDetailDialogVisible">
      <redeemOrderDetailDialog
        v-model="redeemOrderDetailDialogVisible"
        :orderId="redeemOrderDetailDialogData.orderId"
        :data="redeemOrderDetailDialogData"
      />
    </template>
    <template v-if="exportExcelDialogVisible">
      <ExportExcelDialog
        v-model="exportExcelDialogVisible"
        :fetchApi="getExchangeOrderCanExportFiled"
        :queryParams="queryParams"
        downloadTitle="申工社报表明细"
        exportUrl="/admin/orderExport/exportUserOrderList"
      />
    </template>
  </PageWrapLayout>
</template>

<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { convertOrderStatusOptions, convertOrderStatusOptionsMapping } from '@/apis/order/order'
import { queryRedeemOrderList, queryWaitOrderCount,newConvertOrderStatusOptionsMapping } from '@/apis/order/redeemOrder'
import { onCommonExport } from '@/utils'
import { ElMessage } from 'element-plus'
import { columns } from './constants'
import { getOrderYearTimeObj } from '@/utils'
import redeemOrderDetailDialog from '@views/order/redeemOrder/redeemOrderDetailDialog.vue'
import { orderSourceOptionsMapping } from '@/apis/order/order'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import {
  getExchangeOrderCanExportFiled
} from '@/apis/order/redeemOrder'
defineOptions({
  name: 'PointsOrder'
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
  orderSource: 2
})
const searchFormRules = reactive({})
const tabActiveName = ref('allCount')
const cancleRef = ref({})
const tabsData = ref({})

const onTabClick = (tab) => {
  const _filter = convertOrderStatusOptions.find((item) => item.name === tab.paneName)
  pagination.value = {
    pageNum: 1,
    pageSize: 10,
    convertOrderStatus: _filter.value !== '' ? _filter.value : undefined,
    currentCursor: undefined,
    pageDirectionStatus: undefined,
    orderSource: 2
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
  // getTotal()
}

const reset = () => {
  pagination.value.pageNum = 1
  pagination.value.pageSize = 10
  pagination.value.currentCursor = undefined
  pagination.value.pageDirectionStatus = undefined

  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range
  const _index2 = baseColumns.findIndex((item) =>  item.searchType === 'radio' && item.name === 'orderStatus')

  baseColumns[_index2].value = 1

  onRefresh()
}

const onSubmit = () => {
  pagination.value.pageNum = 1
  pagination.value.currentCursor = undefined
  pagination.value.pageDirectionStatus = undefined
  onRefresh()
}

/** 查看订单按钮操作 */
const redeemOrderDetailDialogVisible = ref(false)
const redeemOrderDetailDialogData = ref()
const handleView = (row) => {
  redeemOrderDetailDialogData.value = row
  redeemOrderDetailDialogVisible.value = true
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

  queryRedeemOrderList(Object.assign({}, queryParmas, paginationOther), cancleRef).then(
    (response) => {
      const { list: listData, totalCount, ...other } = response.data

      list.value = listData || []
      total.value = totalCount || 0
      pageCursor.value = other
      loading.value = false
    }
  )
}

const exportExcelDialogVisible = ref(false)
const queryParams = ref({})
const onExport = () => {
  queryParams.value = getFormParams()
  queryParams.value.orderSource = 2
  exportExcelDialogVisible.value = true
}
onActivated(() => {
  onRefresh()
})
</script>
