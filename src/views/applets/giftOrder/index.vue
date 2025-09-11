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
      :hasExpand="true"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['applets:giftOrder:export']"
          type="warning"
          icon="download"
          size="small"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >订单导出</el-button
        >
      </template>
      <template #orderNo="scope">
        <span v-if="scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
        <span class="link" @click="handleView(scope.row)">{{ scope.row.orderNo }}</span>
      </template>

      <template #accountType="scope">
        <EnumTag
          :mapping="accountTypeOptionsMapping"
          name="accountType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #orderStatuses="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="orderStatus" :scope="scope" />
      </template>
    </TableWithSearchForm>
    <template v-if="orderCompleteDetailDrawerVisible">
      <orderCompleteDetailDrawer
        ref="orderCompleteDetailDrawerDataRef"
        v-model="orderCompleteDetailDrawerVisible"
        :data="orderCompleteDetailDrawerData"
        type="view"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import {
  queryOrderDetailInfoById,
  orderStatusOptionsMapping,
  accountTypeOptionsMapping
} from '@/apis/order/order'
import { listWaitReceiveOrder } from '@/apis/order/giftOrder'
import { onCommonExport } from '@/utils'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
defineOptions({
  name: 'GiftOrderList'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}
/** 查看订单按钮操作 */
const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()
const handleView = (row) => {
  queryOrderDetailInfoById(row.odId).then((response) => {
    if (response.resCode === '200') {
      const _data = response.data
      orderCompleteDetailDrawerData.value = _data
      orderCompleteDetailDrawerVisible.value = true
    }
  })
}
const exportLoading=ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value=true
  onCommonExport({
    onSuccess:()=>{
      exportLoading.value=false
    },
    queryParams,
    url: '/miniGiftManager/order/exportWaitReceiveList',
    confirmTitle: '是否确认导出待领取订单列表?',
    downloadTitle: '待领取订单列表'
  })
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listWaitReceiveOrder(Object.assign({}, queryParams, pagination)).then((response) => {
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
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value?.[0]
        searchParams.endOrderTime = item?.value?.[1]
        delete searchParams.orderTime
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
