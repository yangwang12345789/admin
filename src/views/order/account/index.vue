<template>
  <PageWrapLayout>
    <TableWithSearchForm
      ref="tableRef"
      label-width="100px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      @page-change="onPageChange"
      @size-change="onSizeChange"
      layout="total, sizes, prev, next"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <div class="inline-block margin-right-12" v-hasPermi="['order:account:batchCheck']">
          <importCheckFileButton
            importType="check"
            @onRefresh="onRefresh"
            :checkApi="batchPurchaseAuditPayCheck"
            :submitApi="batchPurchaseAuditPay"
          >
            <el-button type="primary" icon="upload" size="small">采购对账导入</el-button>
          </importCheckFileButton>
        </div>
        <div class="inline-block margin-right-12" v-hasPermi="['order:account:finalBatchCheck']">
          <importCheckFileButton
            importType="audit"
            @onRefresh="onRefresh"
            :checkApi="batchFinAuditPayCheck"
            :submitApi="batchFinAuditPay"
          >
            <el-button type="primary" icon="upload" size="small">财务对账导入</el-button>
          </importCheckFileButton>
        </div>

        <el-button
          size="small"
          v-hasPermi="['order:account:fileExport']"
          type="warning"
          icon="download"
          @click="handleFileExport"
          >文件导出</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['order:account:export']"
          type="success"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >订单导出</el-button
        >
      </template>
      <template #header>
        <el-row class="header">
          <p>
            总成本价：{{ payOrderStatusCountData.totalCostPrice }}元 ，总结算价：{{
              payOrderStatusCountData.totalInPrice
            }}元，总订单量：{{ payOrderStatusCountData.totalOrderCount }}
          </p>
        </el-row>
      </template>
      <template #odNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleView(scope.row, 'view')">{{ scope.row.odNo }}</span>
      </template>
      <template #sendStatus="scope">
        <EnumTag :mapping="sendStatusOptionsMapping" name="sendStatus" :scope="scope" />
      </template>
      <template #odStatus="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="odStatus" :scope="scope" />
        <div>
          {{
            scope.row.refundStatus === 0
              ? '供应商退款中'
              : scope.row.refundStatus === 2
                ? '财务退款中'
                : ''
          }}
        </div>
      </template>

      <template #auditPayStatuses="scope">
        <template
          v-if="
            scope.row && !(scope.row.odStatus === 5 && [1, 0].includes(scope.row.auditPayStatus))
          "
        >
          <EnumTag :mapping="auditPayStatusOptionsMapping" name="auditPayStatus" :scope="scope" />
        </template>
        <template v-else>-</template>
        <div v-if="scope.row && [2, 3].includes(scope.row.auditPayStatus)">
          {{ scope.row.auditTime }}
        </div>

        <div v-if="scope.row && scope.row.auditPayStatus === 1">
          {{ scope.row.cgAuditTime }}
        </div>

        <div v-if="scope.row && scope.row.auditPayStatus === 4">
          {{ scope.row.refundTime }}
        </div>
      </template>

      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['order:account:view']"
              @click="handleView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon>查看
            </div>

            <div
              class="btn-link"
              v-if="scope.row.auditPayStatus == 0 && ![0, 2, 3].includes(scope.row.refundStatus)"
              v-hasPermi="['order:account:firstAudit']"
              @click="handleAccountCheck(scope.row)"
            >
              <el-icon><document-checked /></el-icon>采购对账
            </div>

            <div
              class="btn-link"
              v-hasPermi="['order:account:audit']"
              v-if="scope.row.auditPayStatus == 1 && ![0, 2, 3].includes(scope.row.refundStatus)"
              @click="handleAuditCheck(scope.row)"
            >
              <el-icon><document-checked /></el-icon>财务对账
            </div>

            <div
              class="btn-link"
              v-hasPermi="['order:account:confirm']"
              v-if="scope.row.auditPayStatus == 3"
              @click="handleConfirmPayment(scope.row)"
            >
              <el-icon><circle-check /></el-icon> 确认回款
            </div>
          </template>
        </el-dropdown></template
      >
    </TableWithSearchForm>
    <template v-if="importFileVisible">
      <importFile
        ref="importFileRef"
        v-model="importFileVisible"
        @onSubmit="submitImport"
        title="文件导出"
        confirmText="导 出"
        :action="`${VITE_APP_BASE_API}/admin/orderExport/fileOrderImport`"
      >
        <template #download>
          <div class="link">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
        </template>
      </importFile>
    </template>
    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        type="view"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  queryAuditPayGoodsOrderList,
  purchaseAuditPay,
  finAuditPay,
  confirmReceiptPayment,
  batchPurchaseAuditPayCheck,
  batchPurchaseAuditPay,
  batchFinAuditPayCheck,
  batchFinAuditPay,
  queryAuditPayOrderStatisticsData
} from '@/apis/order/account'
import {
  queryOrderDetailInfoById,
  orderStatusOptionsMapping,
  auditPayStatusOptionsMapping,
  refundStatusOptionsMapping,
  sendStatusOptionsMapping
} from '@/apis/order/order'
import { onCommonExport } from '@/utils'
import { ElMessage, ElMessageBox } from 'element-plus'
import importCheckFileButton from '@/views/components/importCheckFileButton.vue'
import importFile from '@views/components/importFile.vue'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { getOrderYearTimeObj } from '@/utils'

defineOptions({
  name: 'AccountOrder'
})

const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=订单文件导出模板.xls'
const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  currentCursor: undefined,
  pageDirectionStatus: undefined, //翻页方向 1-下一页 2-上一页
  pageSize: 10
}
let pagination = reactive(initParmas)
let payOrderStatusCountData = ref({
  totalCostPrice: 0, //总成本价
  totalInPrice: 0, //总结算价
  totalSalesPrice: 0, //总销售额
  totalOrderCount: 0 //总订单量
})
const searchFormRules = reactive({})

const onRefresh = () => {
  getTotal()
  getList()
}

const onSizeChange = (val) => {
  pagination.pageSize = val
  onRefresh()
}
const onPageChange = (val) => {
  pagination.pageNum = val
}
const pageCursor = ref()
const onPrevClick = (v) => {
  console.log('>>> onPrevClick', v)
  pagination.pageDirectionStatus = 2
  pagination.currentCursor = pageCursor.value.prevCursor
  onRefresh()
}

const onNextClick = (v) => {
  console.log('>>> onNextClick', v)
  pagination.pageDirectionStatus = 1
  pagination.currentCursor = pageCursor.value.nextCursor
  onRefresh()
}
const importFileVisible = ref(false)
const handleFileExport = () => {
  importFileVisible.value = true
}

/** 查看订单按钮操作 */
const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()
const type = ref()
const handleView = (row, operationType) => {
  queryOrderDetailInfoById(row.odId).then((response) => {
    type.value = operationType
    orderCompleteDetailDrawerData.value = response.data
    orderCompleteDetailDrawerVisible.value = true
  })
}

/** 对账按钮操作 */
const handleAccountCheck = (row) => {
  let data = {
    odId: row.odId
  }
  let price = parseFloat((row.goodsOneSupPrice * row.odNum).toFixed(2))
  ElMessageBox.confirm(
    row.odNo + '，' + row.deliveryGoodsName + '，总结算价为：' + price,
    '采购确认对账',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(function () {
    purchaseAuditPay(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('对账成功')
        onRefresh()
      }
    })
  })
}

/** 财务对账按钮操作 */
const handleAuditCheck = (row) => {
  let data = {
    odId: row.odId
  }
  let price = parseFloat((row.goodsOneSupPrice * row.odNum).toFixed(2))
  ElMessageBox.confirm(
    row.odNo + '，' + row.deliveryGoodsName + '，总结算价为：' + price,
    '财务确认对账',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(function () {
    finAuditPay(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('对账成功')
        onRefresh()
      }
    })
  })
}
/** 确认回款按钮操作 */
const handleConfirmPayment = (row) => {
  let price = parseFloat((row.goodsOneSupPrice * row.odNum).toFixed(2))
  ElMessageBox.confirm(
    row.odNo + '，' + row.deliveryGoodsName + '，回款金额为：' + price,
    '确认回款',
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(function () {
    confirmReceiptPayment({
      odId: row.odId
    }).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('确认成功')
        onRefresh()
      }
    })
  })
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
    url: '/admin/orderExport/exportAuditPayGoodsOrderList',
    confirmTitle: '是否确认导出所有订单对账数据?',
    downloadTitle: '订单对账列表',
    isXlsx: true
  })
}
const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.auditPayStatus = pagination.auditPayStatus
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  if (!isNotNeedFetch) onRefresh()
}
const importFileRef = ref()
const submitImport = (res) => {
  if (!res) {
    ElMessage.error('请选择导入文件')
    return
  }
  importFileRef.value?.setLoading(false)
  onCommonExport({
    queryParams: {
      odIdList: res.odIdList
    },
    isXlsx: true,
    url: '/admin/orderExport/fileExportOrder',
    downloadTitle: '文件导出列表',
    onSuccess: () => {
      importFileRef.value?.close()
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  console.log('baseColumns', baseColumns)
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (Array.isArray(item.value) && item.value.length > 0) {
        searchParams[item.name] = item.value.join(',')
      } else if (Array.isArray(item.value) && item.value.length === 0) {
        searchParams[item.name] = undefined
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

const getTotal = () => {
  let queryParams = getFormParams()
  queryAuditPayOrderStatisticsData(queryParams).then((response) => {
    if (response.resCode === '200') {
      payOrderStatusCountData.value = response.data
    }
  })
}

const onSubmit = () => {
  pagination.pageNum = 1
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  onRefresh()
}

const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  const { pageNum, ...paginationOther } = pagination
  queryAuditPayGoodsOrderList(Object.assign({}, paginationOther, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      const { list: listData, totalCount, ...other } = response.data

      list.value = listData || []
      total.value = totalCount || 0
      pageCursor.value = other
      console.log('getList加载完了')
    }
  })
}

onActivated(() => {
  onRefresh()
})
</script>

<style scoped lang="scss">
.ell {
  width: 190px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
.header {
  p {
    padding: 15px 0;
    margin: 0;
    font-size: 16px;
    line-height: 1.5;
  }
}
</style>
