<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      :searchSpan="4"
      @onSortTableChange="onSortTableChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="140px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['analyse:salesData:export']"
          type="warning"
          icon="download"
          size="small"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listSalesDataReport, listSalesDept } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'SalesDataReport'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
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
    url: '/dataReport/exportProjectSalesDataReport',
    confirmTitle: '是否确认导出销售报表?',
    downloadTitle: '销售报表'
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

const onSortTableChange = (e) => {
  pagination.projectTotalSalesPriceSortStatus = undefined
  pagination.projectTotalDiscountProfitSortStatus = undefined
  pagination.groupBuyingSalesPriceSortStatus = undefined
  pagination.groupBuyingDiscountProfitSortStatus = undefined
  pagination.boxSalesPriceSortStatus = undefined
  pagination.boxDiscountProfitSortStatus = undefined
  if (e.prop === 'projectTotalSalesPrice') {
    pagination.projectTotalSalesPriceSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'projectTotalDiscountProfit') {
    pagination.projectTotalDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'groupBuyingSalesPrice') {
    pagination.groupBuyingSalesPriceSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'groupBuyingDiscountProfit') {
    pagination.groupBuyingDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'boxSalesPrice') {
    pagination.boxSalesPriceSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'boxDiscountProfit') {
    pagination.boxDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  }

  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listSalesDataReport(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.salesDataReportList || []
      total.value = response.data?.totalCount || 0
    }
  })
}

const getDeptData = () => {
  listSalesDept().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'deptId')
    baseColumns[_index].options = response.data?.salesDeptList.map((item) => ({
      label: item.name,
      value: item.deptId
    }))
  })
}
onMounted(() => {
  getDeptData()
  getList()
})
</script>
