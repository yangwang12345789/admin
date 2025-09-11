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
      :tabsOptions="saleCostOptions"
      :tabActiveName="tabActiveName"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      :searchFormRules="searchFormRules"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          v-hasPermi="['logisticsReconciliation:saleCost:exportOrder']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
        <costImportButton @onRefresh="onRefresh" />
        <saleImportButton @onRefresh="onRefresh" />
      </template>

      <template #operation="scope" v-if="tabActiveName === 'alreadyMatch'">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['logisticsReconciliation:saleCost:view']"
            class="no-margin"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleLogView(scope.row)"
            >查看</el-button
          >
        </div>
      </template>
    </TabTable>

    <template v-if="costTableDialogVisible">
      <costTableDialog v-model="costTableDialogVisible" :sendNo="sendNo" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { capitalizeFirstLetter } from '@/utils'
import costImportButton from '@views/logisticsReconciliation/components/costImportButton.vue'
import saleImportButton from '@views/logisticsReconciliation/components/saleImportButton.vue'
import {
  queryJkyOrderLogisticsFeesList,
  saleCostOptions
} from '@/apis/logisticsReconciliation/index'
import { onCommonExport } from '@/utils'

import costTableDialog from '@views/logisticsReconciliation/saleCost/costTableDialog.vue'

defineOptions({
  name: 'SaleCost'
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
  queryStatus: 1
}
let pagination = reactive(initParmas)
const tabActiveName = ref('alreadyMatch')
const searchFormRules = reactive({})

const cancleRef = ref({})
const onTabClick = (tab) => {
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = saleCostOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.queryStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.queryStatus = +_filter.value
  }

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
const onRefresh = () => {
  getList()
}

const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.queryStatus = pagination.queryStatus
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/exportJkyOrderLogisticsFeesList',
    confirmTitle: '是否确认导出所有订单数据项?',
    downloadTitle: '销售订单物流费'
  })
}

const costTableDialogVisible = ref(false)
const sendNo = ref()
const handleLogView = (row) => {
  sendNo.value = row.sendNo
  costTableDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, initParmas)
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  queryJkyOrderLogisticsFeesList(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
      console.log('getList加载完了')
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'billingTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startBillingTime = item?.value[0]
        searchParams.endBillingTime = item?.value[1]
        delete searchParams.billingTime
      } else if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (
        ['sendMoney'].includes(item.name) &&
        (item?.value?.[0] >= 0 || item?.value?.[1] >= 0)
      ) {
        searchParams[`min${capitalizeFirstLetter(item.name)}`] = item?.value[0]
        searchParams[`max${capitalizeFirstLetter(item.name)}`] = item?.value[1]
        delete searchParams[item.name]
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
</script>
