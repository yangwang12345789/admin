<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="140px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tabsOptions="purchaseOrderStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      searchPaddingLeft="40px"
      rowKey="purchaseOrderId"
      @tabClick="onTabClick"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          size="small"
          type="primary"
          v-hasPermi="['project:purchaseOrder:dgmAudit']"
          :disabled="!(!notSelectRow && purchaseOrderStatus === 1)"
          @click="handleUpdate('dgmAudit')"
          >采购总监审核</el-button
        >
      </template>
      <template #purchaseOrderNo="scope">
        <span class="link" @click="handleUpdate('view', scope.row)">{{
          scope.row.purchaseOrderNo
        }}</span>
      </template>
      <template #orderType="scope">
        <EnumTag :mapping="orderTypeOptionsMapping" name="orderType" :scope="scope" />
      </template>
      <template #purchaseOrderStatus="scope">
        <EnumTag
          :mapping="purchaseOrderStatusOptionsMapping"
          name="purchaseOrderStatus"
          :scope="scope"
        />
      </template>
      <template #generateDeliveryOrderStatus="scope">
        <EnumTag
          :mapping="generateStatusOptionsMapping"
          name="generateDeliveryOrderStatus"
          :scope="scope"
        />
      </template>
      <template #orderSource="scope">
        <EnumTag :mapping="orderSourceOptionsMapping" name="orderSource" :scope="scope" />
      </template>

      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['project:purchaseOrder:view']"
              @click="handleUpdate('view', scope.row)"
            >
              <el-icon><View /></el-icon>查看
            </div>
            <div
              class="btn-link"
              v-show="scope.row.purchaseOrderStatus == 0"
              v-hasPermi="['project:purchaseOrder:edit']"
              @click="handleUpdate('edit', scope.row)"
            >
              <el-icon><Edit /></el-icon> 修改
            </div>
            <div
              class="btn-link"
              v-show="
                scope.row.generatePrepayOrderStatus == 1 || scope.row.generatePrepayOrderStatus == 3
              "
              v-hasPermi="['project:purchaseOrder:viewPrepayOrder']"
              @click="handleViewPrepayOrder(scope.row)"
            >
              <el-icon><View /></el-icon> 查看预付款申请单
            </div>
            <div
              class="btn-link"
              v-show="
                scope.row.generatePrepayOrderStatus == 2 || scope.row.generatePrepayOrderStatus == 3
              "
              v-hasPermi="['project:purchaseOrder:createPrepayOrder']"
              @click="handlePrepayOrder(scope.row)"
            >
              <el-icon><Money /></el-icon>生成预付款申请单
            </div>
            <div
              class="btn-link"
              v-show="
                scope.row.purchaseOrderStatus == 4 && scope.row.generateDeliveryOrderStatus == 0
              "
              v-hasPermi="['project:purchaseOrder:generatedeliveryOrder']"
              @click="handleGenerateOrder(scope.row)"
            >
              <el-icon><Document /></el-icon>生成发货订单
            </div>
            <div
              class="btn-link"
              v-show="
                scope.row.purchaseOrderStatus == 4 && scope.row.generateDeliveryOrderStatus == 1
              "
              v-hasPermi="['project:purchaseOrder:viewDeliveryOrder']"
              @click="handleViewOrder(scope.row)"
            >
              <el-icon><Document /></el-icon>查看发货订单
            </div>
            <div
              class="btn-link"
              v-show="scope.row.generateDeliveryOrderStatus == 0"
              v-hasPermi="['project:purchaseOrder:editAddress']"
              @click="handleEditAddressInfo(scope.row)"
            >
              <el-icon><EditPen /></el-icon>修改收货地址
            </div>
          </template>
        </el-dropdown>
      </template>
    </TabTable>
    <template v-if="addressFormDialogVisible">
      <addressFormDialog
        v-model="addressFormDialogVisible"
        :data="addressFormDialogData"
        :submitApi="updateReceiptAddressInfo"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="purchaseOrderDetailDrawerVisible">
      <purchaseOrderDetailDrawer
        v-model="purchaseOrderDetailDrawerVisible"
        :data="purchaseOrderDetailDrawerData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="prepayOrderDetailDrawerVisible">
      <prepayOrderDetailDrawer
        v-model="prepayOrderDetailDrawerVisible"
        :data="prepayOrderDetailDrawerData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, computed, onActivated, watchEffect } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import addressFormDialog from '@views/project/components/order/addressFormDialog.vue'
import { columns } from './constants'
import {
  purchaseOrderStatusOptions,
  orderTypeOptionsMapping,
  generateStatusOptionsMapping,
  orderSourceOptionsMapping,
  purchaseOrderStatusOptionsMapping,
  listPurchaseOrder,
  generateDeliveryOrder
} from '@/apis/project/purchaseOrder'
import { updateReceiptAddressInfo, getAddressInfo } from '@/apis/project/order'
import purchaseOrderDetailDrawer from '@views/project/purchaseOrder/detailDrawer.vue'
import prepayOrderDetailDrawer from '@views/project/prepayOrder/detailDrawer.vue'
import { useRoute, useRouter } from 'vue-router'
const route = useRoute()

defineOptions({
  name: 'PurchaseOrderList'
})

const tableRef = ref()
const router = useRouter()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10,
  purchaseOrderStatus: undefined
})
let tabsData = reactive({})
const tabActiveName = ref('allNum')
const searchFormRules = reactive({})
let selectTableRow = ref([])
const purchaseOrderStatus = computed(() => selectTableRow.value[0]?.purchaseOrderStatus)
const notSelectRow = computed(() => selectTableRow.value.length === 0)
const cancleRef = ref({})
const onTabClick = (tab) => {
  selectTableRow.value = []
  tableRef.value?.clearSelection()
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = purchaseOrderStatusOptions.find((item) => item.name === tab.paneName)
  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.purchaseOrderStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.purchaseOrderStatus = +_filter.value
  }

  getList()
}
const onSelectionChange = (val) => {
  selectTableRow.value = val[0] ? [val[0]] : []
  if (val.length > 1) {
    tableRef.value?.clearSelection()
    tableRef.value?.toggleRowSelection(val.pop())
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
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
/** 查看发货订单按钮操作 */
const handleViewOrder = (row) => {
  router.push({ path: '/project/deliveryOrder', query: { projectNo: row.projectNo } })
}

/** 生成预付款申请单按钮操作 */
const prepayOrderDetailDrawerVisible = ref(false)
const prepayOrderDetailDrawerData = ref()
const handlePrepayOrder = (row) => {
  prepayOrderDetailDrawerData.value = {
    ...row,
    type: 'order'
  }
  prepayOrderDetailDrawerVisible.value = true
}
/** 查看预付款申请单按钮操作 */
const handleViewPrepayOrder = (row) => {
  router.push({
    path: '/project/prepayOrder',
    query: { purchaseOrderNo: row.purchaseOrderNo }
  })
}

// 查看、修改
const purchaseOrderDetailDrawerVisible = ref(false)
const purchaseOrderDetailDrawerData = ref()
const handleUpdate = (type, row) => {
  const selectRow = row ? row : selectTableRow.value[0]
  purchaseOrderDetailDrawerData.value = {
    ...selectRow,
    type
  }
  purchaseOrderDetailDrawerVisible.value = true
}
/** 生成发货订单按钮操作 */
const handleGenerateOrder = (row) => {
  ElMessageBox.confirm('是否确认生成发货订单?', row.purchaseOrderNo, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    generateDeliveryOrder(row.purchaseOrderId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('生成成功')
      }
    })
  })
}
/** 修改收货地址按钮操作 */
const addressFormDialogVisible = ref(false)
const addressFormDialogData = ref()
const handleEditAddressInfo = (row) => {
  getAddressInfo(row.projectId).then((response) => {
    if (response.resCode === '200') {
      addressFormDialogData.value = {
        subtitle: row.purchaseOrderNo,
        projectId: response.data.projectId,
        addressType: response.data.addressType,
        receiptName: response.data.receiptName,
        receiptMobile: response.data.receiptMobile,
        receiptAddress: response.data.receiptAddress,
        addressUrl: response.data.addressUrl
          ? [
              {
                fileUrl: response.data.addressUrl
              }
            ]
          : []
      }
      addressFormDialogVisible.value = true
    }
  })
}

const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10
  })

  const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)
  if (index > -1) baseColumns[index].value = undefined
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listPurchaseOrder(Object.assign({}, queryParams, pagination, { cancleRef })).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data.page?.list || []
      total.value = response.data.page?.totalCount || 0
      tabsData = response.data.auditCountVO || {}
      console.log('getList加载完了')
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value[0]
        searchParams.endCreateTime = item?.value[1]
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
