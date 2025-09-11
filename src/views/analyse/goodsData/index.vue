<template>
  <PageWrapLayout>
    <TabTable
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      :tabsOptions="mallOptions"
      :tabActiveName="tabActiveName"
      @tabClick="onTabClick"
      :defaultSortProps="defaultSortProps"
      :searchSpan="4"
      @onSortTableChange="onSortTableChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['analyse:goodsData:export']"
          type="warning"
          icon="download"
          size="small"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
    </TabTable>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listGoodsDataReport, mallOptions } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'GoodsDataReport'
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
  pagination = {
    pageNum: 1,
    pageSize: 10,
    mallSource: pagination.mallSource
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const defaultSortProps = ref({ prop: 'totalSalesNum', order: 'descending' })
const tabActiveName = ref('all')
const cancleRef = ref({})
const onTabClick = (tab) => {
  const _filter = mallOptions.find((item) => item.name === tab.paneName)
  pagination = {
    pageNum: 1,
    pageSize: 10,
    mallSource: _filter.value !== '' ? _filter.value.toString() : undefined
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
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
    url: '/dataReport/exportGoodsDataReport',
    confirmTitle: '是否确认导出商品数据报表?',
    downloadTitle: '商品数据报表'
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
  pagination.salesNumSortStatus = undefined
  pagination.salesPriceSortStatus = undefined
  pagination.beforeDiscountProfitSortStatus = undefined
  pagination.afterDiscountProfitSortStatus = undefined
  if (e.prop === 'totalSalesNum') {
    pagination.salesNumSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'totalSalesPrice') {
    pagination.salesPriceSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'beforeDiscountProfit') {
    pagination.beforeDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'afterDiscountProfit') {
    pagination.afterDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  }

  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listGoodsDataReport(Object.assign({}, pagination, queryParams), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
