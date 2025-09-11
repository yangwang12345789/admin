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
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['analyse:afterSale:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>

      <template #header>
        <el-row class="header">
          <p class="title">
            总订单数量：{{ afterSalesData.totalOrderNum }} ，总客诉订单：{{
              afterSalesData.totalAfterSalesNum
            }}，总客诉率：{{ afterSalesData.complainRate }}；<template
              v-if="afterSalesCount.length > 0"
              >客诉情况为：
              <span v-for="(item, index) in afterSalesCount" :key="index">
                <span>{{ item.afterSalesType }}：</span>
                <span class="red">{{ item.afterSaleNum }}</span
                >{{ index === afterSalesCount.length - 1 ? '；' : '，' }}
              </span></template
            >以下列表为客诉订单列表：
          </p>
        </el-row>
      </template>
      <template #operation="scope">
        <el-button
          v-hasPermi="['analyse:afterSale:view']"
          link
          size="small"
          type="primary"
          @click="handleView(scope.row)"
          >查看全部</el-button
        >
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <afterSaleDetailTableDialog
        v-model="dialogVisible"
        :data="dialogData"
        @onRefresh="getList"
        :afterSaleTypeOptions="afterSaleTypeOptions"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { columns } from './constants'
import { getAfterSaleType, listAfterSaleAnalysis, getAfterSaleCount } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'
import afterSaleDetailTableDialog from '@views/analyse/afterSale/afterSaleDetailTableDialog.vue'

defineOptions({
  name: 'AfterSaleForm'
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
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/orderExport/exportAfterSaleAnalysis',
    confirmTitle: '是否确认导出客诉订单报表数据?',
    downloadTitle: '客诉订单列表'
  })
}
const dialogVisible = ref(false)
let dialogData = ref({})
const handleView = (row) => {
  if (row) {
    const { supName } = row
    let queryParams = getFormParams()
    const { afterSalesStartTime, afterSalesEndTime } = queryParams
    dialogData.value = {
      supName,
      afterSalesStartTime,
      afterSalesEndTime
    }
    dialogVisible.value = true
  }
}
const tableRef = ref()

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'solveTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.afterSalesStartTime = item?.value?.[0]
        searchParams.afterSalesEndTime = item?.value?.[1]
        delete searchParams.solveTime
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
  listAfterSaleAnalysis(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

const afterSalesCount = ref([])
const afterSalesData = ref({})
const getAfterSaleCountData = () => {
  let queryParams = getFormParams()

  getAfterSaleCount(queryParams).then((response) => {
    afterSalesCount.value = response.data.list
    afterSalesData.value = response.data
  })
}
const afterSaleTypeOptions = ref([])
const getAfterSaleTypeData = () => {
  getAfterSaleType(1).then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'afterSalesType')
    const _options = [{ label: '全部', value: '' }].concat(
      response.data.map((item) => ({
        label: item.afterSalesType,
        value: item.id
      }))
    )
    baseColumns[_index].options = _options
    afterSaleTypeOptions.value = _options
  })
}

onMounted(() => {
  getAfterSaleTypeData()
  getAfterSaleCountData()
  getList()
})
</script>
<style lang="scss">
.header {
  .title {
    margin-bottom: 10px;
    font-size: 16px;
    line-height: 1.5;
  }
}
.red {
  color: #e02020;
}
</style>
