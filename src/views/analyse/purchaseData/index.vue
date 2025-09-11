<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="topData.loading"
      :columns="baseColumns.filter((item) => item.name !== 'bottom')"
      :data="topData.list"
      :hasPagination="false"
      searchPaddingLeft="24px"
      ref="tableRef"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['analyse:purchaseData:export']"
          type="warning"
          icon="download"
          size="small"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #top>
        <el-table-column prop="cgName" label="采购" align="center" />
        <el-table-column prop="totalSalesNum" label="销售量" align="center" />
        <el-table-column prop="totalSalesPrice" label="销售额" align="center" />
        <el-table-column prop="beforeDiscountProfit" label="利润(折扣前)" align="center" />
        <el-table-column prop="afterDiscountProfit" label="利润(折扣后)" align="center" />
      </template>
      <template #footer>
        <TableWithSearchForm
          :loading="bottomData.loading"
          :columns="baseColumns.filter((item) => item.name !== 'top')"
          :data="bottomData.list"
          :hasPagination="false"
          :hasSearch="false"
        >
          <template #bottom>
            <el-table-column prop="cgName" label="采购" align="center" />
            <el-table-column prop="offlineTotalSalesPrice" label="销售额" align="center" />
            <el-table-column prop="offlineTotalProfit" label="利润" align="center" />
          </template>
        </TableWithSearchForm>
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listPurchaseDataReport } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'PurchaseDataReport'
})

const topData = ref({
  list: [],
  loading: true
})

const bottomData = ref({
  list: [],
  loading: true
})

import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})

const reset = (isNotNeedFetch) => {
  pagination = initParams
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const exportLoading=ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value=true
  onCommonExport({
    onSuccess:()=>{
      exportLoading.value=false
    },
    queryParams,
    url: '/dataReport/exportPurchaseDataReport',
    confirmTitle: '是否确认导出采购业绩报表?',
    downloadTitle: '采购业绩报表'
  })
}

const tableRef = ref()

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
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

const getList = () => {
  topData.value.loading = true
  bottomData.value.loading = true
  let queryParams = getFormParams()
  listPurchaseDataReport(Object.assign({}, pagination, queryParams)).then((response) => {
    topData.value.loading = false
    bottomData.value.loading = false
    if (response.resCode === '200') {
      topData.value.list = response.data.onlineReport.onlineReportList
      bottomData.value.list = response.data.offlineReport.offLineReportList
      const _index = baseColumns.findIndex((item) => item.name === 'top')
      const _index2 = baseColumns.findIndex((item) => item.name === 'bottom')
      baseColumns[_index].label = response.data.onlineReport?.onlineReportName
      baseColumns[_index2].label = response.data.offlineReport?.offlineReportName
    }
  })
}

onActivated(() => {
  getList()
})
</script>
