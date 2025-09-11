<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="100px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :hasExpand="true"
      :showRow="2"
      rowKey="odId"
      :tabActiveName="tabActiveName"
      :tabsOptions="refundodStatusOptions"
      :tabsData="tabsData"
      layout="total, sizes, prev, next"
      @page-change="onPageChange"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @prev-click="onPrevClick"
      @next-click="onNextClick"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <div class="btn-row">
          <el-button
            type="warning"
            icon="download"
            @click="handleExport"
            size="small"
            :loading="exportLoading"
            :disabled="exportLoading"
            v-hasPermi="['order:refundOrder:export']"
            >订单导出</el-button
          >
        </div>
      </template>
      <template #odNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleView(scope.row, 'view')">{{ scope.row.odNo }}</span>
      </template>
      <template #odStatus="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="odStatus" :scope="scope" />
      </template>

      <template #refundStatus="scope">
        <EnumTag :mapping="refundStatusOptionsMapping" name="refundStatus" :scope="scope" />
      </template>

      <template #auditPayStatus="scope">
        <EnumTag :mapping="auditPayStatusOptionsMapping" name="auditPayStatus" :scope="scope" />
      </template>
      <template #accountType="scope">
        <EnumTag
          :mapping="accountTypeOptionsMapping"
          name="accountType"
          :scope="scope"
          :isSpan="true"
        />
      </template>

      <template #sendStatus="scope">
        <EnumTag :mapping="sendStatusOptionsMapping" name="sendStatus" :scope="scope" />
      </template>

      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['order:refundOrder:view']"
              @click="handleView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon>查看
            </div>

            <div
              v-hasPermi="['order:refundOrder:agree']"
              v-if="scope.row.refundStatus == 2"
              class="btn-link"
              @click="onAgreeRefund(scope.row)"
            >
              <el-icon><Check /></el-icon>同意退款
            </div>
            <div
              v-hasPermi="['order:refundOrder:refuse']"
              v-if="scope.row.refundStatus == 2"
              class="btn-link"
              @click="onRefuseRefund(scope.row)"
            >
              <el-icon><CircleClose /></el-icon>驳回退款
            </div>
          </template>
        </el-dropdown></template
      >
    </TabTable>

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
  refundodStatusOptions,
  orderStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  queryOrderDetailInfoById,
  sendStatusOptionsMapping,
  auditPayStatusOptionsMapping
} from '@/apis/order/order'
import {
  agreeRefund,
  refusalRefund,
  queryOrderRefundStatusCount,
  queryRefundGoodsOrderList
} from '@/apis/order/refundOrder'
import { onCommonExport } from '@/utils'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { getOrderYearTimeObj } from '@/utils'

defineOptions({
  name: 'RefundOrder'
})
const tabActiveName = ref('waitJarliRefundCount')
const tabsData = ref({})
const cancleRef = ref({})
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
  pageSize: 10,
  queryRefundStatus: 2
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})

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
const onRefresh = () => {
  getTotal()
  getList()
}
const onTabClick = (tab) => {
  const _filter = refundodStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.queryRefundStatus = _filter.value !== '' ? _filter.value : undefined
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined

  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  onRefresh()
}

/** 查看订单按钮操作 */
const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()
const type = ref()
const handleView = (row, operationType) => {
  type.value = operationType
  queryOrderDetailInfoById(row.odId).then((response) => {
    if (response.resCode === '200') {
      const _data = response.data
      orderCompleteDetailDrawerData.value = _data
      orderCompleteDetailDrawerVisible.value = true
    }
  })
}

// 同意退款
const onAgreeRefund = (row) => {
  const data = {
    odId: row.odId
  }
  ElMessageBox.confirm(
    row.auditPayStatus === 1
      ? '该订单为待财务对账，同意退款后，将无法继续对账。'
      : '是否确认同意退款?',
    row.odNo,
    {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }
  ).then(() => {
    agreeRefund(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('退款成功')
        onRefresh()
      }
    })
  })
}
// 驳回退款
const onRefuseRefund = (row) => {
  ElMessageBox.prompt(row.odNo, '驳回退款', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入驳回退款理由',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      odId: row.odId,
      operateRemark: value
    }
    refusalRefund(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('驳回退款成功')
        onRefresh()
      }
    })
  })
}

const reset = (isNotNeedFetch) => {
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.queryRefundStatus = pagination.queryRefundStatus
  pagination.currentCursor = undefined
  pagination.pageDirectionStatus = undefined
  const _index = baseColumns.findIndex((item) => item.name === 'orderTime')

  baseColumns[_index].value = getOrderYearTimeObj().range

  if (!isNotNeedFetch) onRefresh()
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.queryRefundStatus = pagination.queryRefundStatus
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/orderExport/exportRefundGoodsOrderList',
    confirmTitle: '是否确认导出所有退款订单数据项?',
    downloadTitle: '退款订单列表',
    isXlsx: true
  })
}
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (item.name === 'deliveryTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startDeliveryTime = item?.value[0]
        searchParams.endDeliveryTime = item?.value[1]
        delete searchParams.deliveryTime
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
  queryOrderRefundStatusCount().then((response) => {
    if (response.resCode === '200') {
      tabsData.value = response.data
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

  queryRefundGoodsOrderList(Object.assign({}, paginationOther, queryParams, { cancleRef })).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        const { list: listData, totalCount, ...other } = response.data

        list.value = listData || []
        total.value = totalCount || 0
        pageCursor.value = other
        console.log('getList加载完了')
      }
    }
  )
}

onActivated(() => {
  onRefresh()
})
</script>
