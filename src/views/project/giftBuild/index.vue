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
      :tabsOptions="giftPreBuildStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      :searchSpan="4"
      searchPaddingLeft="24px"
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
          v-hasPermi="['project:giftBuild:saleDir']"
          type="primary"
          :disabled="!(!notSelectRow && selectAuditStatus === 1)"
          @click="handleAudit('salesDirAudit')"
          >销售总监审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:giftBuild:opeAudit']"
          type="primary"
          :disabled="!(!notSelectRow && selectAuditStatus === 3)"
          @click="handleAudit('opeAudit')"
          >采购审核</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['project:giftBuild:finAudit']"
          type="primary"
          :disabled="!(!notSelectRow && selectAuditStatus === 5)"
          @click="handleAudit('finAudit')"
          >财务审核</el-button
        >
      </template>
      <template #applyNo="scope">
        <span class="link" @click="handleUpdate(scope.row, 'view')">{{ scope.row.applyNo }}</span>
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

      <template #generateStatus="scope">
        <EnumTag :mapping="generateStatusOptionsMapping" name="generateStatus" :scope="scope" />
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
                v-hasPermi="['project:giftBuild:view']"
                @click="handleAudit('view', scope.row)"
              >
                <el-icon><View /></el-icon> 查看
              </div>
              <div
                class="btn-link"
                v-show="scope.row.generateStatus !== 1"
                v-hasPermi="['project:giftBuild:viewGift']"
                plain
                size="mini"
                type="primary"
                icon="el-icon-view"
                @click="handleViewGift(scope.row)"
              >
                <el-icon><View /></el-icon>查看礼券
              </div>
              <div
                class="btn-link"
                v-show="scope.row.auditStatus === 7 && scope.row.generateStatus !== 3"
                v-hasPermi="['project:giftBuild:createCard']"
                @click="onCreateCard(scope.row)"
              >
                <el-icon><CreditCard /></el-icon> 生成礼券
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TabTable>
    <template v-if="miniGiftCardTableDialogVisible">
      <miniGiftCardTableDialog
        v-model="miniGiftCardTableDialogVisible"
        :data="miniGiftCardTableDialogData"
        :submitApi="saveGiftCard"
        :recordId="recordId"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="giftBuildFormDialogVisible">
      <giftBuildFormDialog
        v-model="giftBuildFormDialogVisible"
        :data="giftBuildFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, onActivated } from 'vue'
import { ElMessageBox } from 'element-plus'
import { queryReadyCreateBox } from '@/apis/project/order'
import { columns } from './constants'
import {
  listGenerateBoxApply,
  giftPreBuildStatusOptions,
  auditStatusOptionsMapping,
  generateStatusOptionsMapping,
  getGenerateBoxApply,
  saveGiftCard
} from '@/apis/project/giftBuild'
import miniGiftCardTableDialog from '@views/project/components/order/miniGiftCardTableDialog.vue'
import giftBuildFormDialog from '@views/project/giftBuild//giftBuildFormDialog.vue'
import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'GiftBuildList'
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
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
let tabsData = reactive({})
const tabActiveName = ref('allNum')
const searchFormRules = reactive({})
let selectTableRow = ref([])
const selectAuditStatus = computed(() => selectTableRow.value[0]?.auditStatus)
const notSelectRow = computed(() => selectTableRow.value.length === 0)
const cancleRef = ref({})
const onTabClick = (tab) => {
  selectTableRow.value = []
  tableRef.value?.clearSelection()
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = giftPreBuildStatusOptions.find((item) => item.name === tab.paneName)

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
const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10,
    auditStatus: undefined,
    auditRefuse: undefined
  })
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}
const type = ref()
const giftBuildFormDialogVisible = ref(false)
const giftBuildFormDialogData = ref()
const handleAudit = (auditType, row) => {
  type.value = auditType
  const recordId = row?.recordId || selectTableRow.value[0].recordId
  getGenerateBoxApply(recordId).then((response) => {
    if (response.resCode === '200') {
      giftBuildFormDialogData.value = response.data
      giftBuildFormDialogVisible.value = true
    }
  })
}
const handleViewGift = (row) => {
  router.push({ path: '/gift/giftCard', params: { projectNo: row.projectNo } })
}

const miniGiftCardTableDialogVisible = ref()
const miniGiftCardTableDialogData = ref()
const recordId = ref()
const onCreateCard = (row) => {
  queryReadyCreateBox({ projectId: row.projectId }).then((response) => {
    if (response.resCode === '200') {
      miniGiftCardTableDialogData.value = {
        ...response.data,
        subtitle: row.projectName
      }
      recordId.value = row.recordId
      miniGiftCardTableDialogVisible.value = true
    }
  })
}
const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  let purchaseOrderNo = route.params.purchaseOrderNo
  if (purchaseOrderNo) {
    queryParams.purchaseOrderNo = purchaseOrderNo
  }
  listGenerateBoxApply(Object.assign({}, queryParams, pagination, { cancleRef })).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data.page?.list || []
        total.value = response.data.page?.totalCount || 0
        tabsData = response.data.auditCount || {}
        console.log('getList加载完了')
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
      } else if (item.name === 'auditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startAuditTime = item?.value[0]
        searchParams.endAuditTime = item?.value[1]
        delete searchParams.auditTime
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
