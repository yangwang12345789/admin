<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="2"
      :tabsOptions="auditStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      rowKey="recordId"
      @selection-change="onSelectionChange"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['distributor:review:sale']"
          type="primary"
          size="small"
          :disabled="!(hasSelectRow && selectAuditStatus.every((item) => item == 0))"
          @click="handleAudit('openAudit', '批量销售审核')"
          >批量销售审核</el-button
        >

        <el-button
          v-hasPermi="['distributor:review:saleLeader']"
          type="primary"
          size="small"
          :disabled="!(hasSelectRow && selectAuditStatus.every((item) => item == 1))"
          @click="handleAudit('saleLeaderAudit', '批量销售主管复核')"
          >批量销售主管复核</el-button
        >

        <el-button
          v-hasPermi="['distributor:review:fin']"
          type="primary"
          size="small"
          :disabled="!(hasSelectRow && selectAuditStatus.every((item) => item == 2))"
          @click="handleAudit('finAudit', '批量财务审核')"
          >批量财务审核</el-button
        >

        <el-button
          v-hasPermi="['distributor:review:gmo']"
          type="primary"
          size="small"
          :disabled="!(hasSelectRow && selectAuditStatus.every((item) => item == 3))"
          @click="handleAudit('gmoAudit', '批量总经办审核')"
          >批量总经办审核</el-button
        >
      </template>

      <template #auditStatus="scope">
        <EnumTag :mapping="auditStatusOptionsMapping" name="auditStatus" :scope="scope" />
      </template>
      <template #changeType="scope">
        <EnumTag :mapping="changeTypeOptionsMapping" name="changeType" :scope="scope" />
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <ViewLogButton
            :data="{
              ...scope.row,
              title: scope.row.distributorName
            }"
            :params="{
              recordId: scope.row.recordId
            }"
            :fetchApi="queryAuditLogList"
          />
        </div>
      </template>
    </TabTable>

    <template v-if="reviewFormDialogVisible">
      <reviewFormDialog
        v-model="reviewFormDialogVisible"
        :data="reviewFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed } from 'vue'
import { columns } from './constants'
import {
  auditStatusOptions,
  auditStatusOptionsMapping,
  changeTypeOptionsMapping,
  queryDistributorGoodsAuditList,
  queryAuditLogList,
  queryDistributorGoodsAuditStatusCount
} from '@/apis/distributor/review'
import reviewFormDialog from '@views/distributor/review/reviewFormDialog.vue'

defineOptions({
  name: 'Review'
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
const tableRef = ref()
const onRefresh = () => {
  getTotal()
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
let tabsData = ref({})
const tabActiveName = ref('allNum')
const searchFormRules = reactive({})
const cancleRef = ref({})
const onTabClick = (tab) => {
  const _filter = auditStatusOptions.find((item) => item.name === tab.paneName)
  pagination = {
    pageNum: 1,
    pageSize: 10,
    auditStatus: _filter.value !== '' ? _filter.value : undefined
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  onRefresh()
}
let selectTableRow = ref([])
const hasSelectRow = computed(() => selectTableRow.value.length > 0)
const selectAuditStatus = computed(() => selectTableRow.value.map((item) => item.auditStatus))
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  onRefresh()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  onRefresh()
}

/** 审核按钮操作 */
const reviewFormDialogVisible = ref(false)
let reviewFormDialogData = ref({})
const handleAudit = (auditType, title) => {
  reviewFormDialogData.value = {
    recordIds: selectTableRow.value.map((item) => item.recordId),
    title,
    auditType,
    subtitle: `已选择：${selectTableRow.value.length}条`
  }
  reviewFormDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    auditStatus: pagination.auditStatus
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}

const getList = () => {
  loading.value = true
  const queryParmas = getFormParams()
  queryDistributorGoodsAuditList(Object.assign({}, queryParmas, pagination), cancleRef).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data.list || []
        total.value = response.data.totalCount || 0
      }
    }
  )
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
const getTotal = () => {
  let queryParams = getFormParams()
  queryDistributorGoodsAuditStatusCount(queryParams).then((response) => {
    if (response.resCode === '200') {
      let totalList = {
        allNum: 0
      }
      let _data = response.data || []
      auditStatusOptions
        .filter((item) => item.value !== '')
        .forEach((item, index) => {
          const _filter = _data.find((key) => key.auditStatus === index)
          totalList[item.name] = _filter ? _filter.statusCount : 0
        })

      tabsData.value = totalList
    }
  })
}

onActivated(() => {
  getTotal()
  getList()
})
</script>

<style lang="scss">
.custom-cancel-button {
  background-color: #ff4d4d !important; /* 红色背景 */
  color: white !important; /* 白色文字 */
  border-color: #ff4d4d !important;
}

/* 悬停状态 */
.custom-cancel-button:hover {
  background: #ff7875 !important;
  border-color: #ff7875 !important;
}
</style>
