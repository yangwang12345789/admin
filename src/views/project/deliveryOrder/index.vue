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
      searchPaddingLeft="0px"
      rowKey="odId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          v-hasPermi="['project:deliveryOrder:batchSend']"
          type="primary"
          icon="upload"
          @click="handleImport('batchSend')"
          size="small"
          >批量发货</el-button
        >
        <el-button
          v-hasPermi="['project:deliveryOrder:againSend']"
          type="primary"
          icon="upload"
          @click="handleImport('batchAgainSend')"
          size="small"
          >批量补发</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:deliveryOrder:receipt']"
          type="primary"
          icon="circle-check"
          @click="handleBatchReceipt"
          >筛选后批量签收</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:deliveryOrder:batchEditGoods']"
          type="warning"
          icon="editPen"
          :disabled="selectTableRow.length === 0"
          @click="handleBatchEditGoods"
          >批量变更订单商品</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:deliveryOrder:export']"
          type="success"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >批量导出</el-button
        >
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
      <template #sendStatus="scope">
        <EnumTag :mapping="sendStatusOptionsMapping" name="sendStatus" :scope="scope" />
      </template>

      <template #accountType="scope">
        <EnumTag
          :mapping="accountTypeOptionsMapping"
          name="accountType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['project:deliveryOrder:view']"
              @click="handleView(scope.row, 'view')"
            >
              <el-icon><View /></el-icon> 查看
            </div>
            <div
              class="btn-link"
              v-if="[1].includes(scope.row.odStatus)"
              v-hasPermi="['project:deliveryOrder:send']"
              @click="handleView(scope.row, 'send')"
            >
              <el-icon><Edit /></el-icon>发货
            </div>
            <div
              class="btn-link"
              v-if="[2].includes(scope.row.odStatus)"
              v-hasPermi="['project:deliveryOrder:againSend']"
              @click="handleView(scope.row, 'againSend')"
            >
              <el-icon><Edit /></el-icon> 补发
            </div>

            <div
              class="btn-link"
              v-if="[2, 3, 4].includes(scope.row.odStatus)"
              v-hasPermi="['project:deliveryOrder:editLog']"
              @click="handleView(scope.row, 'editLog')"
            >
              <el-icon><Edit /></el-icon> 修改物流
            </div>
            <div
              class="btn-link"
              v-show="scope.row.logisticsId"
              v-hasPermi="['project:deliveryOrder:viewSend']"
              @click="handleLogisticsView(scope.row)"
            >
              <el-icon><View /></el-icon> 查看物流
            </div>
            <div
              class="btn-link"
              v-if="[2, 3, 4].includes(scope.row.odStatus) && [1, 2].includes(scope.row.sendStatus)"
              v-hasPermi="['project:deliveryOrder:receiptLogistics']"
              @click="handleReceiptLogistics(scope.row)"
            >
              <el-icon><CircleCheck /></el-icon> 物流签收
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:deliveryOrder:editAddress']"
              @click="handleAddress(scope.row)"
            >
              <el-icon><Edit /></el-icon> 修改地址
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:deliveryOrder:editGoods']"
              @click="handleEditGoods(scope.row)"
              v-if="scope.row.goodsType !== 1"
            >
              <el-icon><Edit /></el-icon> 变更订单商品
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:deliveryOrder:goodsRecord']"
              @click="handleGoodsRecordView(scope.row)"
            >
              <el-icon><Edit /></el-icon> 商品变更记录
            </div>
          </template>
        </el-dropdown>
      </template>

      <template #deliveryOrderSendStatus="scope">
        <el-tag v-show="scope.row.deliveryOrderSendStatus == 0" type="danger">待发货</el-tag>
        <el-tag v-show="scope.row.deliveryOrderSendStatus == 1" type="success">已发货</el-tag>
      </template>
    </TableWithSearchForm>
    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        ref="orderCompleteDetailDrawerDataRef"
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        :type="type"
        @onSubmit="onSubmitLogic"
      />
    </template>
    <batchSendOrderButton
      ref="batchSendOrderButtonRef"
      class="margin-right-12"
      @onSuccess="
        () => {
          onRefresh()
          orderCompleteDetailDrawerVisible = false
        }
      "
      :type="type"
      :isBatch="isBatchSendOrder"
      :successText="
        isBatchSendOrder
          ? '导入成功'
          : type === 'send'
            ? '发货成功'
            : type === 'editLog'
              ? '修改物流成功'
              : '补发成功'
      "
      :submitApi="
        isBatchSendOrder
          ? type === 'batchSend'
            ? batchOrderSend
            : batchAgainOrderSend
          : type === 'send'
            ? orderSend
            : againSendOrder
      "
      :checkApi="
        isBatchSendOrder
          ? type === 'batchSend'
            ? batchOrderSendCheck
            : batchAgainSendOrderCheck
          : type === 'send'
            ? orderSendCheck
            : ''
      "
      :paramsData="paramsData"
    >
    </batchSendOrderButton>

    <template v-if="addressFormDialogVisible">
      <addressFormDialog
        v-model="addressFormDialogVisible"
        :data="addressFormDialogData"
        @onRefresh="onRefresh"
        :submitApi="updateAddress"
      />
    </template>
    <template v-if="logisticsDetailVisible">
      <logisticsViewDialog
        v-model="logisticsDetailVisible"
        :data="logisticsDetailData"
        type="viewLog"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="changeGoodsFormDialogVisible">
      <changeGoodsFormDialog
        v-model="changeGoodsFormDialogVisible"
        :data="changeGoodsFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="goodsRecordDrawerVisible">
      <goodsRecordDrawer v-model="goodsRecordDrawerVisible" :data="goodsRecordDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, nextTick, watchEffect } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { columns } from './constants'
import { onCommonExport } from '@/utils'
import {
  queryOrderDetailInfoById,
  orderStatusOptionsMapping,
  auditPayStatusOptionsMapping,
  refundStatusOptionsMapping,
  accountTypeOptionsMapping,
  sendStatusOptionsMapping
} from '@/apis/order/order'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import {
  orderSend,
  batchOrderSend,
  orderSendCheck,
  batchOrderSendCheck,
  againSendOrder,
  batchAgainSendOrderCheck,
  batchAgainOrderSend
} from '@/apis/order/orderCenter'
import {
  listDeliveryOrder,
  receiptLogistics,
  batchLogisticsReceipt,
  queryOldInfo,
  batchCheckOrderGoods,
  batchOrderGoodsInfo
} from '@/apis/project/deliveryOrder'
import { updateOrderSend } from '@/apis/order/logisticsOrder'
import { updateAddress } from '@/apis/order/afterSale'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import changeGoodsFormDialog from '@views/components/changeGoodsFormDialog.vue'
import goodsRecordDrawer from '@views/components/goodsRecordDrawer.vue'
import addressFormDialog from '@/views/project/components/addressFormDialog.vue'
import logisticsViewDialog from '@/views/project/components/logisticsViewDialog.vue'
import { queryLogisticsInfo } from '@/apis/common'
import batchSendOrderButton from '@/views/components/batchSendOrderButton.vue'
import isEmpty from 'lodash/isEmpty'
import { useRoute } from 'vue-router'

defineOptions({
  name: 'DeliveryOrder'
})
const route = useRoute()
const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})

const searchFormRules = reactive({})
let selectTableRow = ref([])
const cancleRef = ref({})
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}

const onSelectionChange = (val) => {
  selectTableRow.value = val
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
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10
  })
  const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)
  if (index > -1) baseColumns[index].value = undefined
  if (!isNotNeedFetch) onRefresh()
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

const batchSendOrderButtonRef = ref()
const paramsData = ref()
const isBatchSendOrder = ref(false)

const handleImport = (v) => {
  isBatchSendOrder.value = true
  type.value = v
  nextTick(() => {
    batchSendOrderButtonRef.value?.onBatchSendOrder()
  })
}
// 发货&补发&修改物流
const orderCompleteDetailDrawerDataRef = ref()
const onSubmitLogic = (formData) => {
  const data = {
    odId: formData.odId,
    logisticsList: formData.logisticsList
  }
  if (type.value === 'editLog') {
    updateOrderSend(data).then((response) => {
      orderCompleteDetailDrawerDataRef.value?.setLoading(false)
      if (response.resCode === '200') {
        ElMessage.success('修改物流成功')
        orderCompleteDetailDrawerDataRef.value?.close()
        onRefresh()
      }
    })
    return
  }
  paramsData.value = data
  isBatchSendOrder.value = false
  nextTick(() => {
    orderCompleteDetailDrawerDataRef.value?.setLoading(false)
    batchSendOrderButtonRef.value.onSingleSendOrder()
  })
}

// 查看物流按钮操作
const logisticsDetailVisible = ref(false)
const logisticsDetailData = ref()
const handleLogisticsView = (row) => {
  if (!row.logisticsId) {
    return
  }
  queryLogisticsInfo({ id: row.logisticsId, mobile: row.mobile }).then((response) => {
    if (response.resCode == '200') {
      logisticsDetailData.value = isEmpty(response.data)
        ? {
            list: [],
            subtitle: row.odNo
          }
        : {
            ...response.data,
            subtitle: row.odNo
          }
      logisticsDetailVisible.value = true
    } else {
      ElMessage.error(response.msg)
    }
  })
}
/** 修改地址按钮操作 */
const addressFormDialogVisible = ref(false)
const addressFormDialogData = ref()
const handleAddress = (row) => {
  addressFormDialogData.value = {
    orderId: row.orderId,
    name: row.name,
    mobile: row.mobile,
    address: row.address,
    subtitle: row.odNo
  }

  addressFormDialogVisible.value = true
}
// 商品变更记录
const goodsRecordDrawerVisible = ref(false)
const goodsRecordDrawerData = ref()
const handleGoodsRecordView = (row) => {
  goodsRecordDrawerData.value = {
    ...row,
    subtitle: row.odNo
  }
  goodsRecordDrawerVisible.value = true
}
// 批量变更订单商品
const changeGoodsFormDialogVisible = ref(false)
const changeGoodsFormDialogData = ref({})
const handleBatchEditGoods = () => {
  const _ids = selectTableRow.value.map((item) => item.odId)
  batchCheckOrderGoods(_ids).then((response) => {
    if (response.resCode == '200') {
      batchOrderGoodsInfo(_ids).then((response) => {
        if (response.resCode == '200') {
          changeGoodsFormDialogData.value = {
            ...response.data,
            subtitle: selectTableRow.value[0].odNo,
            isBatch: true,
            odIdList: _ids
          }
          changeGoodsFormDialogVisible.value = true
        }
      })
    }
  })
}
// 变更订单商品操作按钮
const handleEditGoods = (row) => {
  queryOldInfo(row.odId).then((response) => {
    if (response.resCode === '200') {
      changeGoodsFormDialogData.value = {
        ...response.data,
        isBatch: false
      }
      changeGoodsFormDialogVisible.value = true
    }
  })
}
/** 物流签收按钮操作 */
const handleReceiptLogistics = (row) => {
  ElMessageBox.prompt(row.odNo, '是否确认签收该物流', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入签收备注',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      odId: row.odId,
      operateRemark: value
    }
    receiptLogistics(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('物流签收成功')
        onRefresh()
      }
    })
  })
}
/** 批量物流签收按钮操作 */
const handleBatchReceipt = () => {
  const queryParams = getFormParams()
  delete queryParams.pageNum
  delete queryParams.pageSize
  let msg = '筛选后批量签收   '

  ElMessageBox.prompt('', msg, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入签收备注',
    inputType: 'textarea'
  }).then(({ value }) => {
    queryParams.operateRemark = value
    batchLogisticsReceipt(queryParams).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('批量签收成功')
        onRefresh()
      }
    })
  })
}

const exportLoading = ref(false)
const handleExport = () => {
  let queryParams = getFormParams()
  exportLoading.value = true

  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/offlineBusiness/deliveryOrder/exportDeliveryOrderList',
    confirmTitle: '是否确认导出所有采购发货订单数据?',
    downloadTitle: '采购发货订单列表'
  })
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  return listDeliveryOrder(Object.assign({}, queryParams, pagination, { cancleRef })).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (item.name === 'sendTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startDeliveryTime = item?.value[0]
        searchParams.endDeliveryTime = item?.value[1]
        delete searchParams.sendTime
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

onActivated(() => {
  getList()
})

watchEffect(() => {
  const value = route.query.projectNo
  if (value) {
    const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)

    if (index > -1) {
      baseColumns[index].value = value
    }
  }
})
console.log('>>> baseColumns', baseColumns)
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
</style>
