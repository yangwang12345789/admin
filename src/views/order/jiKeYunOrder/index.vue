<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="id"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #header>
        <el-row class="header">
          <p>
            待推送订单数量：{{ totalData.waitPushOrderCount }} ，今日推送订单数：{{
              totalData.todayPushOrderCount
            }}
          </p>
        </el-row>
      </template>
      <template #btn>
        <el-button
          v-hasPermi="['order:jiKeYunOrder:batchPush']"
          type="primary"
          icon="help"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="onPushAgain(undefined, 'push')"
          >批量推送</el-button
        >
        <el-button
          v-hasPermi="['order:jiKeYunOrder:updateOrder']"
          type="primary"
          icon="refresh"
          size="small"
          :loading="orderTypeList.push.loading"
          @click="onSingleUpdate('push')"
          >更新推送订单</el-button
        >
        <el-button
          v-hasPermi="['order:jiKeYunOrder:updateStatus']"
          type="primary"
          icon="help"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="onPushAgain(undefined, 'update')"
          >批量更新订单状态</el-button
        >
        <el-button
          v-hasPermi="['order:jiKeYunOrder:singleupdateStatus']"
          type="primary"
          icon="refresh"
          size="small"
          :loading="orderTypeList.update.loading"
          @click="onSingleUpdate('update')"
          >更新订单状态</el-button
        >
      </template>
      <template #odStatus="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="odStatus" :scope="scope" />
      </template>
      <template #pushStatus="scope">
        <EnumTag :mapping="pushStatusOptionsMapping" name="pushStatus" :scope="scope" />

        <div
          v-show="scope.row && scope.row.pushStatus === 1"
          class="link text-center"
          @click="onViewReason(scope.row.pushFailRemark)"
        >
          查看原因
        </div>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            class="no-margin"
            v-hasPermi="['order:jiKeYunOrder:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleView(scope.row)"
            >查看</el-button
          >

          <el-button
            class="no-margin"
            v-hasPermi="['order:jiKeYunOrder:push']"
            v-show="scope.row.pushStatus === 1"
            size="small"
            link
            type="primary"
            icon="view"
            @click="onPushAgain(scope.row, 'push')"
            >重新推送</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        type="view"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  queryJiKeYunMatchingOrderDetailList,
  rePushJiKeYunOrderDetail,
  batchMatchSendInfo,
  batchMatchJiKeYunOrderDetail,
  chooseBatchMatchSendInfo,
  queryAuditPayOrderStatisticsData
} from '@/apis/order/jiKeYunOrder'
import {
  queryOrderDetailInfoById,
  pushStatusOptionsMapping,
  orderStatusOptionsMapping
} from '@/apis/order/order'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import { showMessage } from '@/utils'
import { ElMessageBox } from 'element-plus'
import { useRoute } from 'vue-router'
const route = useRoute()
defineOptions({
  name: 'JiKeYunOrder'
})
const totalData = ref({
  waitPushOrderCount: 0,
  todayPushOrderCount: 0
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
const searchFormRules = reactive({})

let selectTableRow = ref([])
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
const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '驳回原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}

const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const orderTypeList = ref({
  update: {
    loading: false
  },
  push: {
    loading: false
  }
})
const onSingleUpdate = (type) => {
  orderTypeList.value[type].loading = true

  let apiList = {
    update: batchMatchSendInfo,
    push: batchMatchJiKeYunOrderDetail
  }

  let label = type === 'push' ? '推送' : '更新'
  apiList[type]().then((response) => {
    orderTypeList.value[type].loading = false
    if (response.resCode === '200') {
      onRefresh()
      showMessage(label, response.data)
    }
  })
}

const onPushAgain = (row, type) => {
  const isBatch = !row
  const ids = row ? [row.id] : selectTableRow.value.map((item) => item.id)

  let apiList = {
    update: chooseBatchMatchSendInfo,
    push: rePushJiKeYunOrderDetail
  }

  let label = type === 'push' ? '推送' : '更新'
  let title = isBatch
    ? type === 'push'
      ? ' 是否批量推送选中订单 '
      : '是否批量更新选中订单'
    : '是否重新推送该商品订单？'

  ElMessageBox.confirm(title, '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
    apiList[type]({ ids }).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        showMessage(label, response.data)
      }
    })
  })
}

const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()
const type = ref()
const handleView = (row) => {
  type.value = 'view'
  queryOrderDetailInfoById(row.odId).then((response) => {
    orderCompleteDetailDrawerVisible.value = true
    orderCompleteDetailDrawerData.value = response.data
  })
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  queryJiKeYunMatchingOrderDetailList(Object.assign({}, queryParams, pagination)).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.page?.list || []
        total.value = response.data?.page?.totalCount || 0
        totalData.value = response.data
      }
    }
  )
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (Array.isArray(item.value) && item.value.length > 0) {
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
</style>
