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
          label-width="140px"
        >
          <template #btn>
            <el-button
              v-hasPermi="['analyse:projectData:export']"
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
  listYearProjectDataReport,
  listMonthProjectDataReport,
  mallOptions
} from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'ProjectDataReport'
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
    url = '/dataReport/year/exportProjectDataReport'
    title = '项目年度'
  } else {
    url = '/dataReport/monthly/exportProjectDataReport'
    title = '项目月度'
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
  pagination.projectTotalSalesPriceSortStatus = undefined
  pagination.projectTotalDiscountProfitSortStatus = undefined
  pagination.groupBuyingSalesPriceSortStatus = undefined
  pagination.groupBuyingDiscountProfitSortStatus = undefined
  pagination.boxSalesPriceSortStatus = undefined
  pagination.boxDiscountProfitSortStatus = undefined
  pagination.reportTimeSortStatus = undefined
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
  } else if (e.prop === 'month' || e.prop === 'day') {
    pagination.reportTimeSortStatus = e.order === 'descending' ? 2 : 1
  }

  getList()
}

const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  let func = activeName.value === 'year' ? listYearProjectDataReport : listMonthProjectDataReport
  func(Object.assign({}, pagination, queryParams), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value =
        response.data?.yearProjectReportList || response.data?.monthlyProjectReportList || []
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
