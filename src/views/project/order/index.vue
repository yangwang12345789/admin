<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="150px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="2"
      :hasExpand="true"
      :tabsOptions="projectsStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      :tableRowClassName="tableRowClassName"
      rowKey="projectId"
      @onSelectAutoList="onSelectAutoList"
      @onSortTableChange="onSortTableChange"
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
          v-hasPermi="['project:order:add']"
          type="primary"
          icon="plus"
          @click="onAdd('add')"
          >创建项目</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:operate']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 1)"
          @click="onView('opeAudit')"
          >采购主管审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:dgmAudit']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 2)"
          @click="onView('dgmAudit')"
          >采购总监审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:sale']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 3)"
          @click="onView('salesAudit')"
          >销售审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:saleDir']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 4)"
          @click="onView('salesDirAudit')"
          >销售总监审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:finance']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 5)"
          @click="onView('finAudit')"
          >财务主管审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:deliver']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 6)"
          @click="handleDelivery"
          >交付确认</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:export']"
          type="success"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >项目导出</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:order:exportCgGoods']"
          type="warning"
          icon="download"
          @click="handleExportCgGoods"
          :loading="exportCgGoodsLoading"
          >项目商品导出</el-button
        >
      </template>

      <template #projectName="scope">
        <span class="link" @click="onView('view', scope.row)">
          <span v-if="scope.row && scope.row.projectType >= 1" class="tag warning">{{
            projectTypeOptionsMapping.get(scope.row.projectType).tag
          }}</span>
          <span>{{ scope.row.projectName }}</span>
        </span>
      </template>

      <template #serialNumber="scope">
        <span v-if="scope.row.serialNumber" class="link" @click="onView('view', scope.row)">
          {{ scope.row.serialNumber }}
        </span>
        <span v-else>-</span>
      </template>

      <template #businessType="scope">
        <EnumTag :mapping="businessTypeOptionsMapping" name="businessType" :scope="scope" />
      </template>
      <template #projectStatus="scope">
        <EnumTag :mapping="projectsStatusOptionsMapping" name="projectStatus" :scope="scope" />
      </template>

      <template #paymentStatus="scope">
        <EnumTag :mapping="paymentStatusOptionsMapping" name="paymentStatus" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['project:order:view']"
              @click="onView('view', scope.row)"
            >
              <el-icon><View /></el-icon>查看
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:createGift']"
              v-show="scope.row.boxBtShow === 1"
              @click="onCreateCard(scope.row)"
            >
              <el-icon><Postcard /></el-icon>生成礼券
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:seeGift']"
              v-show="scope.row.boxBtShow === 2"
              @click="onViewGiftCard(scope.row)"
            >
              <el-icon><Postcard /></el-icon>查看礼券
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:createCoffeeminiCard']"
              v-show="scope.row.coffeeBtShow === 1"
              @click="handleCreateCoffeeminiCard(scope.row)"
            >
              <el-icon><Postcard /></el-icon>生成咖啡卡券
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:seeCoffeeminiCard']"
              @click="onViewCoffeeminiCard(scope.row)"
              v-show="scope.row.coffeeBtShow === 2"
            >
              <el-icon><Postcard /></el-icon>查看咖啡卡券
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:edit']"
              @click="onView('edit', scope.row)"
              v-show="[0].includes(scope.row.projectStatus)"
            >
              <el-icon><Edit /></el-icon> 编辑
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:highEdit']"
              @click="onView('highEdit', scope.row)"
            >
              <el-icon><Edit /></el-icon> 高级编辑
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:refund']"
              @click="onView('refund', scope.row)"
              v-show="scope.row.projectType == 0 && [6, 7].includes(scope.row.projectStatus)"
            >
              <el-icon><DocumentRemove /></el-icon>退单
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:supplement']"
              @click="onView('supplement', scope.row)"
              v-show="scope.row.projectType == 0 && [6, 7].includes(scope.row.projectStatus)"
            >
              <el-icon><DocumentAdd /></el-icon>销售补单
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:priceSupplement']"
              @click="onView('priceSupplement', scope.row)"
              v-show="scope.row.projectType == 0 && [6, 7].includes(scope.row.projectStatus)"
            >
              <el-icon><DocumentAdd /></el-icon>成本价补单
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:editAddress']"
              @click="handleEditAddressInfo(scope.row)"
              v-show="[2, 7].includes(scope.row.businessType) && scope.row.projectType !== 3"
            >
              <el-icon><Edit /></el-icon>修改收货地址
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:otherCost']"
              @click="handleOtherCost(scope.row)"
              v-show="scope.row.projectType !== 3"
            >
              <el-icon><Plus /></el-icon>项目其他成本
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:viewFinish']"
              @click="handleViewDelivery(scope.row)"
              v-show="scope.row.projectType !== 3 && [7].includes(scope.row.projectStatus)"
            >
              <el-icon><View /></el-icon>查看交付信息
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:generateOpeOrder']"
              v-show="scope.row.purchaseBtShow === 1"
              @click="handleGenerateOpeOrder(scope.row, 'order')"
            >
              <el-icon><DocumentCopy /></el-icon>生成采购订单
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:viewOpeOrder']"
              @click="handleViewOpeOrder(scope.row)"
              v-show="[6, 7].includes(scope.row.projectStatus) && scope.row.purchaseBtShow === 2"
            >
              <el-icon><View /></el-icon>查看采购订单
            </div>

            <div
              class="btn-link"
              v-hasPermi="['project:order:print']"
              @click="handlePrint(scope.row)"
            >
              <el-icon><Printer /></el-icon>打印
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:statusInit']"
              @click="handleStatusInit(scope.row)"
              v-show="scope.row.projectStatus != 0 && scope.row.projectType !== 3"
            >
              <el-icon><RefreshLeft /></el-icon>状态变更
            </div>
            <div
              class="btn-link"
              v-hasPermi="['project:order:cancel']"
              @click="handleRevoke(scope.row)"
              v-show="
                scope.row.projectStatus < 5 &&
                scope.row.projectStatus > 0 &&
                scope.row.projectType !== 3
              "
            >
              <el-icon><FolderDelete /></el-icon>撤销
            </div>
            <ViewLogButton
              :data="{
                ...scope.row,
                title: scope.row.projectName
              }"
              :params="{
                projectId: scope.row.projectId
              }"
              :fetchApi="queryProjectLogList"
              :isLink="true"
            />

            <div
              class="btn-link danger"
              v-hasPermi="['project:order:delete']"
              v-show="scope.row.projectStatus == 0"
              @click="handleDelete(scope.row)"
            >
              <el-icon> <Delete /> </el-icon>删除
            </div>
          </template>
        </el-dropdown>
      </template>
    </TabTable>
    <template v-if="miniGiftCardTableDialogVisible">
      <miniGiftCardTableDialog
        v-model="miniGiftCardTableDialogVisible"
        :data="miniGiftCardTableDialogData"
        @onRefresh="onRefresh"
      />
    </template>

    <template v-if="miniCardDialogVisible">
      <miniCoffeeCardTableDialog
        v-model="miniCardDialogVisible"
        :data="miniCardDialogData"
        @onRefresh="onRefresh"
      />
    </template>

    <template v-if="addressFormDialogVisible">
      <addressFormDialog
        v-model="addressFormDialogVisible"
        :data="addressFormDialogData"
        :submitApi="updateReceiptAddressInfo"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="otherCostFormDialogVisible">
      <addProjectOtherCostListDialog
        v-model="otherCostFormDialogVisible"
        :data="otherCostFormDialogData"
        @onRefresh="onRefresh"
        @onSubmit="onSubmitOtherCostForm"
        ref="otherCostFormDialogRef"
        type="add"
      />
    </template>

    <template v-if="printDialogVisible">
      <printDialog
        v-model="printDialogVisible"
        type="print"
        :data="printDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="statusChangeFormDialogVisible">
      <statusChangeFormDialog
        v-model="statusChangeFormDialogVisible"
        :data="statusChangeFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="finishDeliveryDialogVisible">
      <finishDeliveryDialog
        v-model="finishDeliveryDialogVisible"
        :data="finishDeliveryDialogData"
        @onRefresh="onRefresh"
        :type="finishDeliveryType"
      />
    </template>

    <template v-if="purchaseOrderDetailDrawerVisible">
      <purchaseOrderDetailDrawer
        v-model="purchaseOrderDetailDrawerVisible"
        :data="purchaseOrderDetailDrawerData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, computed, onActivated } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { columns } from './constants'
import {
  listOrder,
  updateProjectOtherCost,
  projectsStatusOptions,
  projectsStatusOptionsMapping,
  businessTypeOptionsMapping,
  paymentStatusOptionsMapping,
  projectTypeOptionsMapping,
  projectRevoke,
  getPrintInfo,
  getOtherCostList,
  getAddressInfo,
  updateReceiptAddressInfo,
  queryProjectMiniCardData,
  queryProjectFinish,
  delProject,
  queryProjectCount
} from '@/apis/project/order'
import { queryProjectLogList } from '@/apis/common'
import { onCommonExport } from '@/utils'
import miniGiftCardTableDialog from '@views/project/components/order/miniGiftCardTableDialog.vue'
import miniCoffeeCardTableDialog from '@views/project/components/order/miniCoffeeCardTableDialog.vue'
import addressFormDialog from '@views/project/components/order/addressFormDialog.vue'
import addProjectOtherCostListDialog from '@views/project/components/detail/addProjectOtherCostListDialog.vue'
import printDialog from '@views/components/printDialog.vue'
import statusChangeFormDialog from '@views/project/components/order/statusChangeFormDialog.vue'
import finishDeliveryDialog from '@views/project/components/order/finishDeliveryDialog.vue'
import purchaseOrderDetailDrawer from '@views/project/purchaseOrder/detailDrawer.vue'
import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'ProjectList'
})
const route = useRoute()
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
  projectStatus: undefined
})
let tabsData = reactive({})
const tabActiveName = ref('allProjectNum')
const searchFormRules = reactive({})
let selectTableRow = ref([])
const selectProjectStatus = computed(() => selectTableRow.value[0]?.projectStatus)
const notSelectRow = computed(() => selectTableRow.value.length === 0)
const cancleRef = ref({})
const onTabClick = (tab) => {
  selectTableRow.value = []
  tableRef.value?.clearSelection()
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = projectsStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.projectStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.projectStatus = +_filter.value
  }

  onRefresh()
}
const onSelectionChange = (val) => {
  selectTableRow.value = val[0] ? [val[0]] : []
  if (val.length > 1) {
    tableRef.value?.clearSelection()
    tableRef.value?.toggleRowSelection(val.pop())
  }
}
const tableRowClassName = ({ row, rowIndex }) => {
  if (row.projectType === 1) {
    return 'warning-row'
  } else if (row.projectType === 2) {
    return 'success-row'
  }
  return ''
}
const onSortTableChange = (e) => {
  pagination.projectNoSortStatus = undefined
  if (e.prop === 'projectNo') {
    if (e.order === 'descending') {
      pagination.projectNoSortStatus = 2
    } else if (e.order === 'ascending') {
      pagination.projectNoSortStatus = 1
    } else {
      pagination.projectNoSortStatus = undefined
    }
  }
  onRefresh()
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  onRefresh()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  onRefresh()
}

const onRefresh = () => {
  getTotal()
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const purchaseOrderDetailDrawerVisible = ref(false)
const purchaseOrderDetailDrawerData = ref()
const handleGenerateOpeOrder = (row, type) => {
  purchaseOrderDetailDrawerData.value = {
    ...row,
    type: type
  }
  purchaseOrderDetailDrawerVisible.value = true
}

const onView = (type, row) => {
  const selectRow = row ? row : selectTableRow.value[0]
  router.push({
    path: '/project/detail',
    query: { type: type, projectId: selectRow.projectId }
  })
}
const onAdd = () => {
  router.push({
    path: '/project/detail',
    query: { type: 'add' }
  })
}

const finishDeliveryType = ref()
const finishDeliveryDialogVisible = ref(false)
const finishDeliveryDialogData = ref(false)
const handleDelivery = () => {
  finishDeliveryDialogData.value = {
    projectId: selectTableRow.value[0]?.projectId,
    projectName: selectTableRow.value[0]?.projectName
  }
  finishDeliveryType.value = 'edit'
  finishDeliveryDialogVisible.value = true
}

// 查看交付信息
const handleViewDelivery = (row) => {
  queryProjectFinish({
    projectId: row.projectId
  }).then((response) => {
    if (response.resCode === '200') {
      finishDeliveryDialogData.value = {
        ...(response.data !== null ? response.data : {}),
        projectName: row.projectName
      }
      finishDeliveryType.value = 'view'
      finishDeliveryDialogVisible.value = true
    }
  })
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.salesId = pagination.salesId
  queryParams.customerId = pagination.customerId
  queryParams.projectStatus = pagination.projectStatus

  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/project/exportProject',
    confirmTitle: '是否确认导出项目订单数据?',
    downloadTitle: '项目订单列表'
  })
}
const exportCgGoodsLoading = ref(false)
const handleExportCgGoods = () => {
  const queryParams = getFormParams()
  queryParams.salesId = pagination.salesId
  queryParams.customerId = pagination.customerId
  queryParams.projectStatus = pagination.projectStatus

  exportCgGoodsLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportCgGoodsLoading.value = false
    },
    queryParams,
    url: '/admin/project/exportProjectGoods',
    confirmTitle: '是否确认导出商品成本数据?',
    downloadTitle: '商品成本'
  })
}

const onViewGiftCard = (row) => {
  router.push({ path: '/gift/giftCard', query: { projectNo: row.projectNo } })
}
const miniCardDialogVisible = ref(false)
const miniCardDialogData = ref()
const handleCreateCoffeeminiCard = (row) => {
  queryProjectMiniCardData({
    projectId: row.projectId
  }).then((response) => {
    if (response.resCode === '200') {
      miniCardDialogVisible.value = true
      miniCardDialogData.value = {
        list: response.data || [],
        projectName: row.projectName
      }
    }
  })
}

const onSelectAutoList = (name, v, type) => {
  if (name === 'salesName') {
    if (type === 'select') {
      pagination.salesId = v
    } else {
      pagination.salesId = undefined
    }
  }

  if (name === 'cusName') {
    if (type === 'select') {
      pagination.customerId = v
    } else {
      pagination.customerId = undefined
    }
  }
}
const onViewCoffeeminiCard = (row) => {
  router.push({ path: '/coffeemini/card', query: { projectNo: row.projectNo } })
}

const miniGiftCardTableDialogVisible = ref()
const miniGiftCardTableDialogData = ref()
const onCreateCard = (row) => {
  miniGiftCardTableDialogData.value = {
    projectId: row.projectId,
    subtitle: row.projectName
  }

  miniGiftCardTableDialogVisible.value = true
}

const addressFormDialogVisible = ref(false)
const addressFormDialogData = ref()
const handleEditAddressInfo = (row) => {
  getAddressInfo(row.projectId).then((response) => {
    if (response.resCode === '200') {
      addressFormDialogData.value = {
        subtitle: row.projectName,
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
const otherCostFormDialogVisible = ref(false)
const otherCostFormDialogData = ref({})
const otherCostFormDialogDataProjectId = ref()
const handleOtherCost = (row) => {
  getOtherCostList(row.projectId).then((response) => {
    if (response.resCode === '200') {
      otherCostFormDialogData.value = {
        list: response.data || [],
        projectName: row.projectName
      }
      otherCostFormDialogDataProjectId.value = row.projectId
      otherCostFormDialogVisible.value = true
    }
  })
}
const otherCostFormDialogRef = ref()
const onSubmitOtherCostForm = (formData) => {
  updateProjectOtherCost({
    projectId: otherCostFormDialogDataProjectId.value,
    otherCostDTOList: formData
  }).then((response) => {
    otherCostFormDialogRef.value?.setLoading(false)
    if (response.resCode == '200') {
      otherCostFormDialogRef.value?.close()
      ElMessage.success('提交成功')
      onRefresh()
    }
  })
}

const handleViewOpeOrder = (row) => {
  router.push({ path: '/project/purchaseOrder', query: { projectNo: row.projectNo } })
}

const printDialogVisible = ref(false)
const printDialogData = ref()
const handlePrint = (row) => {
  getPrintInfo(row.projectId).then((response) => {
    if (response.resCode === '200') {
      printDialogData.value = response.data || {}
      printDialogData.value.expectDueTime =
        typeof response.data?.expectDueTime === 'string'
          ? response.data?.expectDueTime.substring(0, 10)
          : null
      printDialogVisible.value = true
    }
  })
}
const statusChangeFormDialogVisible = ref(false)
const statusChangeFormDialogData = ref()
const handleStatusInit = (row) => {
  statusChangeFormDialogData.value = row
  statusChangeFormDialogVisible.value = true
}
const handleRevoke = (row) => {
  let data = {
    projectId: row.projectId
  }
  ElMessageBox.confirm('是否确认撤销?', `项目名称：${row.projectName}`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    projectRevoke(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('撤销成功')
      }
    })
  })
}
const handleDelete = (row) => {
  ElMessageBox.confirm('是否确认删除?', `项目名称：${row.projectName}`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delProject(row.projectId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}
const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10,
    salesId: undefined,
    customerId: undefined
  })
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listOrder(Object.assign({}, queryParams, pagination, { cancleRef })).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data.list || []
      total.value = response.data.totalCount || 0
      console.log('getList加载完了')
    }
  })
}

const getTotal = () => {
  queryProjectCount().then((response) => {
    if (response.resCode === '200') {
      projectsStatusOptions.forEach((item) => {
        const _find = response.data.find((key) => key.projectStatus === item.value)

        tabsData[projectsStatusOptionsMapping.get(item.value)?.name] = _find?.projectCount || 0
      })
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
      } else if (item.name === 'cwAuditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startFinAuditTime = item?.value[0]
        searchParams.endFinAuditTime = item?.value[1]
        delete searchParams.cwAuditTime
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
  if (!route.query.cache) {
    selectTableRow.value = []
    tableRef.value?.clearSelection()
  }
  onRefresh()
})
</script>

<style scoped lang="scss">
.view-text {
  color: #409eff;
  cursor: pointer;
  display: block;
}
.off-text {
  color: #ff4949;
}
</style>
