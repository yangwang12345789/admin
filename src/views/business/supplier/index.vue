<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="1"
      :hasExpand="true"
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="supId"
      :searchSpan="4"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['business:supplier:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
        <el-button
          size="small"
          v-hasPermi="['business:supplier:paymentDay']"
          type="success"
          @click="onPaymentDay"
          :disabled="selectTableRow.length === 0"
          >批量修改账期天数</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['business:supplier:audit']"
          type="primary"
          :disabled="!(hasSelectRow && selectAuditStatus === 0)"
          @click="onView('audit')"
          >采购审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['business:supplier:directorAudit']"
          type="primary"
          :disabled="!(hasSelectRow && selectAuditStatus === 1)"
          @click="onView('directorAudit')"
          >采购总监审核</el-button
        >
        <el-button
          size="small"
          v-hasPermi="['business:supplier:export']"
          type="warning"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #auditStatus="scope">
        <el-tag v-if="scope.row && scope.row.auditStatus == 0">待审核</el-tag>
        <el-tag v-else-if="scope.row && scope.row.auditStatus == 1" type="warning"
          >待采购总监审核</el-tag
        >
        <el-tag v-else-if="scope.row && scope.row.auditStatus == 2" type="success">审核通过</el-tag>
        <el-tag v-else-if="scope.row && scope.row.auditStatus == 3" type="danger">审核驳回</el-tag>
        <span v-else>-</span>
      </template>
      <template #paymentType="scope">
        <span v-if="scope.row && scope.row.paymentType == 0">周结</span>
        <span v-else-if="scope.row && scope.row.paymentType == 1">月结</span>
        <span v-else-if="scope.row && scope.row.paymentType == 2">现结</span>
        <span v-else-if="scope.row && scope.row.paymentType == 3">预付</span>
        <span v-else>-</span>
      </template>
      <template #isSupportOne="scope">
        <span v-show="scope.row && scope.row.isSupportOne === 0">能</span>
        <span v-show="scope.row && scope.row.isSupportOne === 1">不能</span>
      </template>
      <template #accountType="scope">
        <el-tag v-if="scope.row && scope.row.accountType == 0">商家自营</el-tag>
        <el-tag v-if="scope.row && scope.row.accountType == 1" type="success">平台代理</el-tag>
      </template>
      <template #isCooperation="scope">
        <EnumTag :mapping="isCooperationOptionsMapping" name="isCooperation" :scope="scope" />
      </template>
      <template #supLevel="scope">
        <span v-if="scope.row && scope.row.supLevel == 1">A</span>
        <span v-if="scope.row && scope.row.supLevel == 2">B</span>
        <span v-if="scope.row && scope.row.supLevel == 3">C</span>
        <span v-if="scope.row && scope.row.supLevel == 4">D</span>
      </template>
      <template #status="scope">
        <EnumTag :mapping="statusOptionsMapping" name="status" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['business:supplier:view']"
              @click="onView('view', scope.row)"
            >
              <el-icon><View /></el-icon> 查看
            </div>

            <div
              v-show="scope.row && [2, 3].includes(scope.row.auditStatus)"
              v-hasPermi="['business:supplier:edit']"
              class="btn-link"
              @click="onView('edit', scope.row)"
            >
              <el-icon><edit /></el-icon> 修改
            </div>

            <div
              v-show="scope.row && scope.row.auditStatus == 2"
              v-hasPermi="['business:supplier:account']"
              class="btn-link"
              @click="onEditAccount(scope.row)"
            >
              <el-icon><EditPen /></el-icon> 修改账号
            </div>
            <ViewLogButton
              :data="{
                ...scope.row,
                title: scope.row.supName
              }"
              :params="{
                supId: scope.row.supId
              }"
              :fetchApi="querySupLogList"
              :isLink="true"
            />
          </template> </el-dropdown
      ></template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <supplierDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        :cgUserOptions="cgUserOptions"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="accountDialogVisible">
      <accountDetailDialog
        :cgUserOptions="cgUserOptions"
        v-model="accountDialogVisible"
        :data="accountDialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated, computed } from 'vue'
import { columns } from './constants'
import {
  listSupplier,
  getSupplier,
  getCgUser,
  getSupplierUser,
  batchUpdatePaymentDay,
  statusOptionsMapping,
  isCooperationOptionsMapping,
  querySupLogList
} from '@/apis/supplier/supplier'
import supplierDetailDialog from '@views/business/supplier/supplierDetailDialog.vue'
import accountDetailDialog from '@views/business/supplier/accountDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'Supplier'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const accountDialogVisible = ref(false)
let accountDialogData = ref({})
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
const selectAuditStatus = computed(() => selectTableRow.value[0]?.auditStatus)
const hasSelectRow = computed(() => selectTableRow.value.length === 1)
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

const tableRef = ref()

const onView = (name, row) => {
  const selectRow = row ? row : selectTableRow.value[0]
  if (selectRow) {
    getSupplier(selectRow.supId).then((response) => {
      if (response.resCode === '200') {
        const _data = response.data
        dialogData.value = _data
        if (_data.supplyType) {
          dialogData.value.supplyType = _data.supplyType.split(',')
        } else {
          dialogData.value.supplyType = []
        }
        if (_data.legalCard) {
          dialogData.value.legalCardA = _data.legalCard.split(',')[0]
          dialogData.value.legalCardB = _data.legalCard.split(',')[1]
        }

        type.value = name
        dialogVisible.value = true
      }
    })
  }
}

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  if (exportLoading.value) return
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/supplier/supplierList/export',
    confirmTitle: '是否确认导出所有供应商列表数据?',
    downloadTitle: '供应商列表'
  })
}
/** 批量修改账期天数按钮操作 */
const onPaymentDay = () => {
  const multiple = !!selectTableRow.value.length

  if (!multiple) {
    ElMessage.info('请勾选供应商')
    return
  }
  const supIds = selectTableRow.value.map((item) => item.supId)

  ElMessageBox.prompt('账期天数', '修改账期天数', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入账期天数',
    inputErrorMessage: '账期天数不能为空',
    inputValidator: (value) => {
      if (!value) {
        return '账期天数不能为空'
      }
    }
  }).then(({ value }) => {
    let data = {
      supIdList: supIds,
      paymentDay: value
    }
    batchUpdatePaymentDay(data).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        getList()
        ElMessage.success('修改成功')
      }
    })
  })
}

const onEditAccount = (row) => {
  if (row) {
    getSupplierUser(row.supId).then((response) => {
      if (response.resCode === '200') {
        accountDialogData.value = response.data
        accountDialogVisible.value = true
      }
    })
  }
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}
const onRefresh = () => {
  tableRef.value?.clearSelection()
  selectTableRow.value = []
  getList()
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listSupplier(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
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

const cgUserOptions = ref([])
/** 查询采购人员信息 */
const getCgUserList = () => {
  getCgUser().then((response) => {
    if (response.resCode === '200') {
      cgUserOptions.value = response.data.buyerList || []
    }
  })
}
onMounted(() => {
  getCgUserList()
})

onActivated(() => {
  getList()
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
.el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
.item {
  margin-right: 10px;
}
</style>
