<template>
  <el-drawer
    :key="drawerKey"
    direction="rtl"
    :model-value="modelValue"
    size="85%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">发货单列表 </span>
        <span class="subtitle">{{ data.orderNo }} </span>
      </div>
    </template>
    <template #default>
      <TableWithSearchForm
        ref="tableRef"
        :loading="loading"
        :columns="baseColumns"
        :data="list"
        :total="total"
        :pagination="pagination"
        :hasExpand="true"
        class="table"
        layout="total, sizes, prev, next"
        @prev-click="onPrevClick"
        @next-click="onNextClick"
        @size-change="onSizeChange"
        @page-change="onPageChange"
      >
        <template #odNo="scope">
          <span v-if="scope.row && scope.row.jiKeYunMatchCount > 0" class="tag">吉</span>
          <span class="link" @click="handleView(scope.row, 'view')">{{ scope.row.odNo }}</span>
        </template>
        <template #orderStatus="scope">
          <EnumTag :mapping="orderStatusOptionsMapping" name="odStatus" :scope="scope" />
        </template>

        <template #sendStatus="scope">
          <EnumTag :mapping="sendStatusOptionsMapping" name="sendStatus" :scope="scope" />
        </template>
      </TableWithSearchForm>
    </template>
    <template #footer>
      <div class="fixed-dialog-footer" style="left: 15%">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-drawer>
  <template v-if="orderCompleteDetailDrawerVisible">
    <orderCompleteDetailDrawer
      v-model="orderCompleteDetailDrawerVisible"
      :data="orderCompleteDetailDrawerData"
      type="view"
    />
  </template>
</template>
<script setup>
import { queryGoodsOrderList } from '@/apis/order/searchOrder'
import {
  queryOrderDetailInfoById,
  orderStatusOptionsMapping,
  sendStatusOptionsMapping
} from '@/apis/order/order'
import orderCompleteDetailDrawer from '@views/components/orderCompleteDetailDrawer.vue'
import { columns } from './redeemOrderDetailconstants'
import { onMounted, ref, reactive } from 'vue'
const props = defineProps(['modelValue', 'data', 'orderId'])
const emit = defineEmits(['update:modelValue'])

const tableRef = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10,
  currentCursor: undefined,
  pageDirectionStatus: undefined //翻页方向 1-下一页 2-上一页
}
let pagination = reactive(initParmas)
/** 查看订单按钮操作 */
const orderCompleteDetailDrawerVisible = ref(false)
const orderCompleteDetailDrawerData = ref()
const type = ref()
const handleView = (row) => {
  queryOrderDetailInfoById(row.odId).then((response) => {
    type.value = 'view'
    orderCompleteDetailDrawerData.value = response.data
    orderCompleteDetailDrawerVisible.value = true
  })
}

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
}
const pageCursor = ref()
const onPrevClick = (v) => {
  console.log('>>> onPrevClick', v)
  pagination.pageDirectionStatus = 2
  pagination.currentCursor = pageCursor.value.prevCursor
  getList()
}

const onNextClick = (v) => {
  console.log('>>> onNextClick', v)
  pagination.pageDirectionStatus = 1
  pagination.currentCursor = pageCursor.value.nextCursor
  getList()
}
const getList = () => {
  loading.value = true
  const { pageNum, ...paginationOther } = pagination

  queryGoodsOrderList(Object.assign({}, paginationOther, { orderId: props.orderId })).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
}

const close = () => {
  emit('update:modelValue', false)
}
onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.table {
  min-height: auto;
}
</style>
