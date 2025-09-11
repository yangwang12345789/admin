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
      @onSelectAutoList="onSelectAutoList"
      @onSortTableChange="onSortTableChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="130px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['analyse:customerData:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #title>
        <el-table-column prop="customerName" label="客户名称" align="center" width="280" />
      </template>
      <template #time1>
        <el-table-column prop="totalProjectMoney" label="项目金额" align="center" />
        <el-table-column prop="projectProfit" label="项目利润" align="center" sortable="custom" />
        <el-table-column label="项目金额差值" align="center">
          <template #default="scope">
            <div
              :class="{
                redInput:
                  Number(scope.row.totalProjectMoney) -
                    Number(scope.row.lastYearTotalProjectMoney) <
                  0,
                greenInput:
                  Number(scope.row.totalProjectMoney) -
                    Number(scope.row.lastYearTotalProjectMoney) >
                  0,
                '':
                  Number(scope.row.totalProjectMoney) -
                    Number(scope.row.lastYearTotalProjectMoney) ==
                  0
              }"
            >
              {{
                parseFloat(
                  (scope.row.totalProjectMoney - scope.row.lastYearTotalProjectMoney).toFixed(2)
                )
              }}
              <i
                :class="{
                  'el-icon-bottom':
                    Number(scope.row.totalProjectMoney) -
                      Number(scope.row.lastYearTotalProjectMoney) <
                    0,
                  'el-icon-top':
                    Number(scope.row.totalProjectMoney) -
                      Number(scope.row.lastYearTotalProjectMoney) >
                    0,
                  '':
                    Number(scope.row.totalProjectMoney) -
                      Number(scope.row.lastYearTotalProjectMoney) ==
                    0
                }"
              ></i>
            </div>
          </template>
        </el-table-column>
        <el-table-column label="项目场景" align="center" width="200">
          <template #default="scope">
            <div class="ell" @click="handleProjectScene(scope.row.projectSceneDescription)">
              {{ scope.row.projectSceneDescription || '-' }}
            </div>
          </template>
        </el-table-column>
      </template>
      <template #time2>
        <el-table-column prop="lastYearTotalProjectMoney" label="项目金额" align="center" />
        <el-table-column
          prop="lastYearProjectProfit"
          label="项目利润"
          align="center"
          sortable="custom"
        />
        <el-table-column label="项目场景" align="center" width="200">
          <template #default="scope">
            <div class="ell" @click="handleProjectScene(scope.row.lastYearProjectSceneDescription)">
              {{ scope.row.lastYearProjectSceneDescription || '-' }}
            </div>
          </template>
        </el-table-column>
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { listCustomerDataReport } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'CustomerDataReport'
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
const onSelectAutoList = (name, v, type) => {
  if (name === 'cusName') {
    if (type === 'select') {
      pagination.customerId = v
    } else {
      pagination.customerId = undefined
    }
  }
}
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
    customerId: undefined
  }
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
    url: '/dataReport/exportCustomerDataReport',
    confirmTitle: '是否确认导出客户数据报表?',
    downloadTitle: '客户数据报表'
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
  pagination.projectProfitStatus = undefined
  pagination.lastYearProjectProfitSortStatus = undefined
  if (e.prop === 'projectProfit') {
    pagination.projectProfitStatus = e.order === 'descending' ? 2 : 1
  } else if (e.prop === 'lastYearProjectProfit') {
    pagination.lastYearProjectProfitSortStatus = e.order === 'descending' ? 2 : 1
  }

  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listCustomerDataReport(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      const currentTimePeriod = response.data.currentTimePeriod
      const lastYearTimePeriod = response.data.lastYearTimePeriod
      const _index = baseColumns.findIndex((item) => item.name === 'time1')
      const _index2 = baseColumns.findIndex((item) => item.name === 'time2')
      baseColumns[_index].label = currentTimePeriod
      baseColumns[_index2].label = lastYearTimePeriod
      list.value = response.data?.page?.list || []
      total.value = response.data?.page?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.ell {
  width: 190px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
