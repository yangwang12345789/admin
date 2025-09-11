<template>
  <el-dialog
    :align-center="true"
    title="客诉订单报表明细"
    :model-value="modelValue"
    width="1200px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="bg"
  >
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['analyse:afterSale:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #orderStatus="scope">
        <EnumTag :mapping="orderStatusOptionsMapping" name="orderStatus" :scope="scope" />
      </template>
      <template #orderRemark="scope">
        <p
          style="
            width: 160px;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            cursor: pointer;
            color: #4d88fe;
          "
          @click="handleOrderRemark(scope.row.orderRemark)"
        >
          {{ scope.row.orderRemark }}
        </p>
      </template>
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { columns } from './afterSaleTypeDetailTableconstants'
import { afterSaleAnalysisDetail } from '@/apis/analyse/index'
import { orderStatusOptionsMapping } from '@/apis/order/order'
import { onCommonExport } from '@/utils'
import { ElMessageBox } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'afterSaleTypeOptions'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const loading = ref(true)
const total = ref(0)
let baseColumns = reactive(
  columns.map((item) => {
    if (item.name === 'afterSalesType') {
      item.value = props.data.afterSalesType
      item.options = props.afterSaleTypeOptions
    }
    if (item.name === 'solveTime') {
      item.value = [props.data.afterSalesStartTime, props.data.afterSalesEndTime]
    }
    return item
  })
)

let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const handleOrderRemark = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '售后记录', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'orderTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startOrderTime = item?.value[0]
        searchParams.endOrderTime = item?.value[1]
        delete searchParams.orderTime
      } else if (item.name === 'deliveryTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startDeliveryTime = item?.value[0]
        searchParams.endDeliveryTime = item?.value[1]
        delete searchParams.deliveryTime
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
/** 导出按钮操作 */
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: `/orderExport/export/afterSaleAnalysisDetail`,
    confirmTitle: '是否确认导出客诉订单报表数据?',
    downloadTitle: '客诉订单报表明细'
  })
}
const getList = () => {
  loading.value = true

  let queryParams = props.data
  afterSaleAnalysisDetail(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}
const close = () => {
  emit('update:modelValue', false)
}

onMounted(() => {
  getList()
})
</script>
<style lang="scss">
.dialog-footer {
  text-align: right;
}
.bg {
  background-color: #f1f1f1;
}
</style>
