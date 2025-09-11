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
      :tabsOptions="projectsStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      @tabClick="onTabClick"
      rowKey="id"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['project:record:operate']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 1)"
          @click="onAudit('opeAudit')"
          >采购总监审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:record:salesAudit']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 3)"
          @click="onAudit('salesAudit')"
          >销售审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:record:saleDir']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 5)"
          @click="onAudit('salesDirAudit')"
          >销售总监审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:record:finance']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 7)"
          @click="onAudit('finAudit')"
          >财务审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:record:gmoAudit']"
          type="primary"
          :disabled="!(!notSelectRow && selectProjectStatus === 11)"
          @click="onAudit('gmoAudit')"
          >总经办审核</el-button
        >
      </template>
      <template #changeContent="scope">
        <span class="link" @click="handleUpdate(scope.row, 'view')">{{
          scope.row.changeContent
        }}</span>
      </template>
      <template #projectNo="scope">
        <span>{{ scope.row.projectNo }} / {{ scope.row.projectName }}</span>
      </template>
      <template #schemeDetail="scope">
        <p class="ell" @click="handleSchemeDetail(scope.row.schemeDetail)">
          {{ scope.row.schemeDetail }}
        </p>
      </template>
      <template #auditStatus="scope">
        <EnumTag :mapping="auditStatusOptionsMapping" name="auditStatus" :scope="scope" />
      </template>
      <template #afterSchemeCostPrice="scope">
        <div
          :class="{
            redInput:
              Number(scope.row.afterSchemeCostPrice) > Number(scope.row.beforeSchemeCostPrice),
            greenInput:
              Number(scope.row.afterSchemeCostPrice) < Number(scope.row.beforeSchemeCostPrice),
            '': Number(scope.row.afterSchemeCostPrice) == Number(scope.row.beforeSchemeCostPrice)
          }"
        >
          {{ scope.row.afterSchemeCostPrice }}
        </div>
      </template>
      <template #goodsCreateTime="scope">
        <div v-show="scope.row.createTime">{{ scope.row.createTime }}</div>
        <div>{{ scope.row.auditSuccessTime || '-' }}</div>
      </template>

      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['project:record:view']"
                @click="onAudit('view', scope.row)"
              >
                <el-icon><View /></el-icon>查看明细
              </div>
              <div
                class="btn-link"
                v-hasPermi="['project:record:edit']"
                @click="onAudit('edit', scope.row)"
              >
                <el-icon><Edit /></el-icon>编辑
              </div>
              <div
                class="btn-link"
                v-hasPermi="['project:record:cancel']"
                @click="handleRevoke(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon>撤销
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TabTable>

    <template v-if="changeGoodsLogDialogVisible">
      <changeGoodsLogDialog
        v-model="changeGoodsLogDialogVisible"
        :data="changeGoodsLogDialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, onBeforeUnmount, onActivated } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import changeGoodsLogDialog from '@views/project/changeGoodsRecord/changeGoodsLogDialog.vue'
import { columns } from './constants'
import { projectTypeOptionsMapping } from '@/apis/project/order'
import {
  listGoodsChange,
  projectsStatusOptions,
  auditStatusOptionsMapping,
  getGoodsInfoByRecord,
  updateProjectNeedChangeRecord,
  projectNeedGoodsChangeBackOut,
  goodsOpeAuditPass,
  goodsOpeAuditRefuse,
  goodsSalesmanAuditPass,
  goodsSalesmanAuditRefuse,
  goodsSalesAuditPass,
  goodsSalesAuditRefuse,
  goodsFinAuditPass,
  goodsFinAuditRefuse,
  goodsGmoAuditPass,
  goodsGmoAuditRefuse
} from '@/apis/project/changeGoods'

import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'ChangeGoodsRecordList'
})

const tableRef = ref()
const router = useRouter()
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
const selectProjectStatus = computed(() => selectTableRow.value[0]?.auditStatus)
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
  pagination.auditStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.auditStatus = +_filter.value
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
const type = ref()
const changeGoodsLogDialogVisible = ref(false)
const changeGoodsLogDialogData = ref()
const onAudit = (auditType, row) => {
  type.value = auditType
  getGoodsInfoByRecord(row?.recordId || selectTableRow.value[0].recordId).then((response) => {
    if (response.resCode === '200') {
      changeGoodsLogDialogData.value = response.data
      changeGoodsLogDialogData.value.boxNo = response.data.beforeChangeProjectNeedGoodsList[0].boxNo
      changeGoodsLogDialogVisible.value = true
    }
  })
}
const handleRevoke = (row) => {
  ElMessageBox.confirm('是否确认撤销?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    projectNeedGoodsChangeBackOut(row.recordId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
      }
    })
  })
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    auditStatus: pagination.auditStatus
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listGoodsChange(Object.assign({}, queryParams, pagination, { cancleRef })).then((response) => {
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
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value[0]
        searchParams.endCreateTime = item?.value[1]
        delete searchParams.createTime
      } else if (item.name === 'auditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startAuditTime = item?.value[0]
        searchParams.endAuditTime = item?.value[1]
        delete searchParams.finAuditTime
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
