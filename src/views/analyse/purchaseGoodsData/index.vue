<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="topData.loading"
      :columns="baseColumns.filter((item) => item.name !== 'bottom')"
      :data="topData.list"
      :hasPagination="false"
      :searchSpan="4"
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
        <el-table-column prop="projectName" label="项目名称" align="center" width="260" />
        <el-table-column prop="projectNo" label="项目编号" align="center" width="150" />
        <el-table-column prop="goodsName" label="商品名称" align="center" width="280" />
        <el-table-column label="项目商品结算价" align="center">
          <template #default="scope">
            <span class="red">{{ scope.row.projectSpuGroupBuyingPrice }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="spuGroupBuyingPrice" label="商品库结算价" align="center" />
        <el-table-column prop="needGoodsNum" label="需求数量" align="center" />
        <el-table-column label="增加总成本" align="center">
          <template #default="scope">
            <span class="red">{{ scope.row.increaseTotalCost }}</span>
          </template>
        </el-table-column>
        <el-table-column prop="cgName" label="采购名称" align="center" />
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
            <el-table-column prop="projectName" label="项目名称" align="center" width="260" />
            <el-table-column prop="projectNo" label="项目编号" align="center" width="150" />
            <el-table-column prop="goodsName" label="商品名称" align="center" width="280" />
            <el-table-column
              prop="projectSpuGroupBuyingPrice"
              label="项目商品结算价"
              align="center"
            >
              <template #default="scope">
                <span class="green">{{ scope.row.projectSpuGroupBuyingPrice }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="spuGroupBuyingPrice" label="商品库结算价" align="center" />
            <el-table-column prop="needGoodsNum" label="需求数量" align="center" />
            <el-table-column prop="reduceTotalCost" label="降低总成本" align="center">
              <template #default="scope">
                <span class="green">{{ scope.row.reduceTotalCost }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="cgName" label="采购名称" align="center" />
          </template>
        </TableWithSearchForm>
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listPurchaseGoodsDataReport } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'PurchaseGoodsDataReport'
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
  listPurchaseGoodsDataReport(Object.assign({}, pagination, queryParams)).then((response) => {
    topData.value.loading = false
    bottomData.value.loading = false
    if (response.resCode === '200') {
      topData.value.list = response.data.increaseGoodsDataReport.increaseGoodsDataReportList
      bottomData.value.list = response.data.reduceGoodsDataReport.reduceGoodsDataReportList
      const _index = baseColumns.findIndex((item) => item.name === 'top')
      const _index2 = baseColumns.findIndex((item) => item.name === 'bottom')
      baseColumns[_index].label = response.data.increaseGoodsDataReport.increaseGoodsDataReportName
      baseColumns[_index2].label = response.data.reduceGoodsDataReport.reduceGoodsDataReportName
    }
  })
}

onActivated(() => {
  getList()
})
</script>
