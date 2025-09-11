<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="130px"
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tabsOptions="saleCostRecordOptions"
      :tabActiveName="tabActiveName"
      searchPaddingLeft="24px"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      :searchFormRules="searchFormRules"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <div class="footer" v-if="totalSendMoney">物流费用总计：{{ totalSendMoney }}</div>
    </TabTable>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  queryTotalLogisticsFees,
  saleCostRecordOptions,
  saleCostRecordOptionsMapping
} from '@/apis/logisticsReconciliation/index'

defineOptions({
  name: 'SaleCostRecord'
})

const searchFormRules = reactive({})
const tableRef = ref()
const totalSendMoney = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10
}
let pagination = reactive(initParmas)
const tabActiveName = ref('salesName')
const onTabClick = (tab) => {
  const activename = tab.paneName
  tabActiveName.value = activename
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  baseColumns.forEach((item, index) => {
    if (['clientName', 'channel', 'salesName'].includes(item.name)) {
      baseColumns[index].hidden = activename !== item.name
    }
  })

  getList()
}
const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, initParmas)
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'billingTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startBillingTime = item?.value[0]
        searchParams.endBillingTime = item?.value[1]
        delete searchParams.billingTime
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
  loading.value = true
  let queryParams = getFormParams()
  const api = saleCostRecordOptionsMapping.get(tabActiveName.value)?.api
  api(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
      console.log('getList加载完了')
    }
  })
}

const getTotalSendMoney = () => {
  let queryParams = getFormParams()
  queryTotalLogisticsFees({
    startBillingTime: queryParams.startBillingTime,
    endBillingTime: queryParams.endBillingTime
  }).then((response) => {
    totalSendMoney.value = response.data.totalSendMoney
  })
}

onActivated(() => {
  getList()
  getTotalSendMoney()
})
</script>
