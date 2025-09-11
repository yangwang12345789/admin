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
      :tabsOptions="receiptStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      :searchSpan="4"
      searchPaddingLeft="24px"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #paymentDays="scope">
        <span>{{ scope.row.paymentDays }}天</span>
      </template>
      <template #paymentStatus="scope">
        <EnumTag :mapping="receiptAuditStatusOptionsMapping" name="paymentStatus" :scope="scope" />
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
                v-hasPermi="['project:receipt:view']"
                @click="handleUpdate(scope.row, 'view')"
              >
                <el-icon><View /></el-icon> 查看
              </div>
              <div
                class="btn-link"
                v-show="scope.row.paymentStatus == 0 || scope.row.paymentStatus == 1"
                v-hasPermi="['project:receipt:payment']"
                @click="handleUpdate(scope.row, 'edit')"
              >
                <el-icon><CircleCheck /></el-icon> 收款
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TabTable>

    <template v-if="receiptFormDialogVisible">
      <receiptFormDialog
        v-model="receiptFormDialogVisible"
        :data="receiptFormDialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import receiptFormDialog from '@views/project/receipt/receiptFormDialog.vue'
import { columns } from './constants'
import {
  getProjectReceiptList,
  receiptStatusOptions,
  receiptAuditStatusOptionsMapping,
  getProjectReceiptInfo
} from '@/apis/project/order'
import { useRoute } from 'vue-router'
defineOptions({
  name: 'ProjectReceiptList'
})

const tableRef = ref()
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
let tabsData = ref({})
const tabActiveName = ref('allNum')
const searchFormRules = reactive({})

const cancleRef = ref({})
const onTabClick = (tab) => {
  tableRef.value?.clearSelection()
  selectTableRow.value = []
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = receiptStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.auditStatus = undefined

  if (_filter && _filter.value !== '') {
    pagination.auditStatus = +_filter.value
  }

  getList()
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
/** 项目收款按钮操作 */
const type = ref()
const receiptFormDialogVisible = ref(false)
const receiptFormDialogData = ref()
const handleUpdate = (row, editType) => {
  type.value = editType
  getProjectReceiptInfo(row.projectId).then((response) => {
    if (response.resCode === '200') {
      receiptFormDialogData.value = response.data
      receiptFormDialogVisible.value = true
    }
  })
}
const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10
  })
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  let purchaseOrderNo = route.params.purchaseOrderNo
  if (purchaseOrderNo) {
    queryParams.purchaseOrderNo = purchaseOrderNo
  }
  getProjectReceiptList(Object.assign({}, queryParams, pagination, { cancleRef })).then(
    (response) => {
      if (response.resCode === '200') {
        list.value = response.data.page?.list || []
        total.value = response.data.page?.totalCount || 0
        tabsData.value = response.data.countVO || {}
        console.log('getList加载完了')
      }
      loading.value = false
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
      } else if (item.name === 'finAuditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startFinAuditTime = item?.value[0]
        searchParams.endFinAuditTime = item?.value[1]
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
