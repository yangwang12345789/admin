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
      :tabsOptions="changeGoodsStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      rowKey="id"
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
          v-hasPermi="['goods:record:operate']"
          type="primary"
          size="small"
          :disabled="!(hasSelectRow && selectAuditStatus === 1)"
          @click="handleAudit('openAudit')"
          >商品审核</el-button
        >

        <el-button
          v-hasPermi="['goods:record:saleDir']"
          type="primary"
          size="small"
          :disabled="!(hasSelectRow && selectAuditStatus === 2)"
          @click="handleAudit('audit')"
          >商品复核</el-button
        >
      </template>
      <template #goodsNo="scope">
        <span class="link" @click="handleAudit('view', scope.row)">{{ scope.row.goodsNo }}</span>
      </template>

      <template #changeType="scope">
        <EnumTag
          :mapping="changeTypeOptionsMapping"
          name="changeType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #auditStatus="scope">
        <EnumTag :mapping="changeGoodsStatusOptionsMapping" name="auditStatus" :scope="scope" />
      </template>

      <template #operation="scope">
        <div class="flex">
          <el-button
            icon="edit"
            size="small"
            type="primary"
            link
            v-hasPermi="['goods:record:view']"
            @click="handleAudit('view', scope.row)"
            >查看</el-button
          >

          <el-button
            size="small"
            type="primary"
            link
            icon="ShoppingCart"
            v-hasPermi="['goods:goods:mall']"
            @click="handleMallGoods(scope.row)"
          >
            商城情况
          </el-button>
          <el-button
            size="small"
            type="primary"
            link
            icon="Connection"
            class="link"
            v-hasPermi="['goods:goods:package']"
            @click="handleGoodsPackage(scope.row)"
          >
            套餐情况
          </el-button>
        </div>
      </template>
    </TabTable>
    <template v-if="dialogVisible">
      <changeGoodsHistoryDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="mallGoodsDrawerVisible">
      <mallGoodsDrawer v-model="mallGoodsDrawerVisible" :data="mallGoodsDrawerData" />
    </template>
    <template v-if="goodsPackageDrawerVisible">
      <goodsPackageDrawer v-model="goodsPackageDrawerVisible" :data="goodsPackageDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed } from 'vue'
import { columns } from './constants'
import {
  changeGoodsStatusOptions,
  changeGoodsStatusOptionsMapping,
  changeTypeOptionsMapping,
  listChangeGoodsRecord,
  getGoodsInfoByRecord
} from '@/apis/goods/changeRecord'
import changeGoodsHistoryDialog from '@views/goods/changeRecord/changeGoodsHistoryDialog.vue'
import mallGoodsDrawer from '@views/goods/goods/mallGoodsDrawer.vue'
import goodsPackageDrawer from '@views/goods/goods/goodsPackageDrawer.vue'

defineOptions({
  name: 'ChangeGoodsRecordList'
})
const dialogVisible = ref(false)
let dialogData = reactive({})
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
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
let tabsData = reactive({})
const tabActiveName = ref('allNum')
const searchFormRules = reactive({})
const cancleRef = ref({})
const onTabClick = (tab) => {
  const _filter = changeGoodsStatusOptions.find((item) => item.name === tab.paneName)
  pagination = {
    pageNum: 1,
    pageSize: 10,
    auditStatus: _filter.value !== '' ? _filter.value : undefined
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  getList()
}
let selectTableRow = ref([])
const hasSelectRow = computed(() => selectTableRow.value.length === 1)
const selectAuditStatus = computed(() => selectTableRow.value[0]?.auditStatus)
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
/** 商城情况按钮操作 */
const mallGoodsDrawerVisible = ref(false)
const mallGoodsDrawerData = ref()
const handleMallGoods = (row) => {
  mallGoodsDrawerData.value = {
    ...row,
    goodsType: 1
  }
  mallGoodsDrawerVisible.value = true
}
/** 套餐情况按钮操作 */
const goodsPackageDrawerVisible = ref(false)
const goodsPackageDrawerData = ref()
const handleGoodsPackage = (row) => {
  goodsPackageDrawerData.value = row
  goodsPackageDrawerVisible.value = true
}
/** 审核按钮操作 */
const type = ref()
const handleAudit = (auditType, row) => {
  type.value = auditType
  getGoodsInfoByRecord(row ? row.id : selectTableRow.value[0]?.id).then((response) => {
    if (response.resCode === '200') {
      dialogData = response.data
      dialogVisible.value = true
    }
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
  const queryParmas = getFormParams()
  listChangeGoodsRecord(Object.assign({}, queryParmas, pagination), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data.list || []
      total.value = response.data.totalCount || 0
      tabsData = response.data.auditCountVO || {}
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
</script>

<style scoped lang="scss">
.btn-row {
  display: flex;
  justify-content: flex-start;
}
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
</style>
