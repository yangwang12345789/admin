<template>
  <PageWrapLayout>
    <el-tabs v-model="activeName" class="big-tabs" @tab-click="handleClick">
      <el-tab-pane v-for="item in tabsList" :label="item.label" :name="item.name" :key="item.name">
        <TabTable
          :loading="loading"
          :columns="baseColumns"
          :data="list"
          searchPaddingLeft="24px"
          ref="tableRef"
          :tabsOptions="mallOptions"
          :tabActiveName="tabActiveName"
          :defaultSortProps="defaultSortProps"
          :hasPagination="false"
          @onSortTableChange="onSortTableChange"
          @tabClick="onTabClick"
          @reset="reset"
          @on-submit="onSubmit"
          label-width="100px"
        >
          <template #btn>
            <el-button
              v-hasPermi="['analyse:goodsOrderData:export']"
              type="warning"
              icon="download"
              size="small"
              @click="handleExport"
                      :loading="exportLoading"
          :disabled="exportLoading"
              >导出</el-button
            >
          </template>
        </TabTable></el-tab-pane
      >
    </el-tabs>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { columns } from './constants'
import dayjs from 'dayjs'
import {
  listYearGoodsOrderDataReport,
  listMonthGoodsOrderDataReport,
  mallOptions
} from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'GoodsOrderDataReport'
})

const defaultSortProps = ref({ prop: 'month', order: 'ascending' })
const loading = ref(true)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({})
const activeName = ref('year')
const tabsList = [
  { name: 'year', label: '年度报表' },
  { name: 'month', label: '月度报表' }
]
const handleClick = (tab) => {
  const _name = tab.paneName
  activeName.value = _name
  const _index = baseColumns.findIndex((item) => item.name === 'reportTime')
  baseColumns[_index].searchType = `date-${_name}`
  baseColumns[_index].value = dayjs().startOf(_name).format('YYYY-MM-DD')

  baseColumns[0].name = _name === 'year' ? 'month' : 'day'
  nextTick(() => {
    getList()
  })
}

const reset = (isNotNeedFetch) => {
  pagination = {
    mallSource: pagination.mallSource
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const tabActiveName = ref('all')
const cancleRef = ref({})
const onTabClick = (tab) => {
  const _filter = mallOptions.find((item) => item.name === tab.paneName)
  pagination = {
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
  let url, title
  if (activeName.value === 'year') {
    url = '/dataReport/year/exportGoodsOrderDataReport'
    title = '商品订单年度数据'
  } else {
    url = '/dataReport/monthly/exportGoodsOrderDataReport'
    title = '商品订单月度数据'
  }
  exportLoading.value=true
  onCommonExport({
    onSuccess:()=>{
      exportLoading.value=false
    },
    queryParams,
    url,
    confirmTitle: '是否确认导出' + title + '报表?',
    downloadTitle: title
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
  pagination.reportTimeSortStatus = undefined
  if (e.prop === 'totalSalesNum') {
    pagination.salesNumSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'totalSalesPrice') {
    pagination.salesPriceSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'beforeDiscountProfit') {
    pagination.beforeDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'afterDiscountProfit') {
    pagination.afterDiscountProfitSortStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'month' || e.prop === 'day') {
    pagination.reportTimeSortStatus = e.order === 'descending' ? 2 : 1
  }

  getList()
}

const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  let func =
    activeName.value === 'year' ? listYearGoodsOrderDataReport : listMonthGoodsOrderDataReport
  func(Object.assign({}, pagination, queryParams), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value =
        response.data?.yearGoodsOrderReportList || response.data?.monthlyGoodsOrderReportList || []
    }
  })
}

onActivated(() => {
  getList()
})
</script>
<style lang="scss">
.big-tabs > .el-tabs__header > .el-tabs__nav-wrap {
  padding-left: 24px;
  .el-tabs__item {
    font-size: 16px;
  }
}
</style>
