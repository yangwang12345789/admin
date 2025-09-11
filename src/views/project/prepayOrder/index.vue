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
      rowKey="prepayOrderId"
      :pagination="pagination"
      :tabsOptions="prepayOrderStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      @tabClick="onTabClick"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      class="prepay"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['project:prepayOrder:opeAudit']"
          type="primary"
          :disabled="!(!notSelectRow && auditStatus === 1)"
          @click="handlePrepayOrder('opeAudit')"
          >采购总监审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:prepayOrder:finAudit']"
          type="primary"
          :disabled="!(!notSelectRow && auditStatus === 3)"
          @click="handlePrepayOrder('finAudit')"
          >财务审核</el-button
        >
      </template>
      <template #prepayOrderNo="scope">
        <span class="link" @click="handlePrepayOrder('view', scope.row)">{{
          scope.row.prepayOrderNo
        }}</span>
      </template>
      <template #auditStatus="scope">
        <EnumTag :mapping="auditStatusOptionsMapping" name="auditStatus" :scope="scope" />

        <div
          v-show="scope.row && scope.row.auditRemark"
          class="link"
          @click="viewAuditReason(scope.row.auditRemark)"
        >
          查看原因
        </div>
      </template>
      <template #deliveryOrderSendStatus="scope">
        <el-tag v-if="scope.row.deliveryOrderSendStatus == 0" type="danger">待发货</el-tag>
        <el-tag v-else-if="scope.row.deliveryOrderSendStatus == 1" type="success">已发货</el-tag>
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            size="small"
            link
            type="primary"
            icon="view"
            v-hasPermi="['project:prepayOrder:view']"
            @click="handlePrepayOrder('view', scope.row)"
            >查看</el-button
          >
          <el-button
            size="small"
            type="primary"
            link
            icon="RefreshRight"
            v-show="[2, 4].includes(scope.row.auditStatus)"
            v-hasPermi="['project:prepayOrder:reapply']"
            @click="handlePrepayOrder('edit', scope.row)"
          >
            重新申请
          </el-button>
        </div>
      </template>
    </TabTable>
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
import { ElMessageBox } from 'element-plus'
import { columns } from './constants'
import {
  listPrepayOrder,
  prepayOrderStatusOptions,
  auditStatusOptionsMapping
} from '@/apis/project/prepayOrder'
import prepayOrderDetailDrawer from '@views/project/prepayOrder/detailDrawer.vue'
import { useRoute } from 'vue-router'
defineOptions({
  name: 'PrepayOrderList'
})

const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}

const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10,
  auditStatus: undefined
})
let tabsData = reactive({})
const tabActiveName = ref('allNum')
const searchFormRules = reactive({})
let selectTableRow = ref([])
const auditStatus = computed(() => selectTableRow.value[0]?.auditStatus)
const notSelectRow = computed(() => selectTableRow.value.length === 0)
const cancleRef = ref({})
const onTabClick = (tab) => {
  selectTableRow.value = []
  tableRef.value?.clearSelection()
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = prepayOrderStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.auditStatus = undefined
  pagination.auditRefuse = undefined

  if (_filter && _filter.value !== '') {
    if (+_filter.value === 4) {
      pagination.auditRefuse = 1
    } else {
      pagination.auditStatus = +_filter.value
    }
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const viewAuditReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '驳回原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}

/** 生成预付款申请单按钮操作 */
const prepayOrderDetailDrawerVisible = ref(false)
const prepayOrderDetailDrawerData = ref()
const handlePrepayOrder = (type, row) => {
  const selectRow = row ? row : selectTableRow.value[0]
  prepayOrderDetailDrawerData.value = {
    ...selectRow,
    type
  }
  prepayOrderDetailDrawerVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10
  })
  const index = baseColumns.findIndex(
    (item) => item.name === 'purchaseOrderNo' && item.search === true
  )
  if (index > -1) baseColumns[index].value = undefined

  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  listPrepayOrder(Object.assign({}, queryParams, pagination, { cancleRef })).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data.page?.list || []
      total.value = response.data.page?.totalCount || 0
      tabsData = response.data.auditCountVO || {}
      loading.value = false
      console.log('getList加载完了')
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  console.log('baseColumns', baseColumns)
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value[0]
        searchParams.endCreateTime = item?.value[1]
        delete searchParams.createTime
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

watchEffect(() => {
  const value = route.query.purchaseOrderNo
  if (value) {
    const index = baseColumns.findIndex(
      (item) => item.name === 'purchaseOrderNo' && item.search === true
    )
    if (index > -1) baseColumns[index].value = value
  }
})

onActivated(() => {
  getList()
})
</script>

<style lang="scss">
.prepay.project-table .flex .el-button.is-link {
  padding: 8px 10px;
}
</style>
