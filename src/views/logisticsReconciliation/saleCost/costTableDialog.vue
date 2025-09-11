<template>
  <el-dialog
    :align-center="true"
    title="物流费用列表"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      @size-change="onSizeChange"
      @page-change="onPageChange"
    >
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { queryLogisticsList } from '@/apis/logisticsReconciliation/index'
import { onMounted, ref, reactive } from 'vue'
import { columns } from '@views/logisticsReconciliation/cost/constants'

const props = defineProps(['modelValue', 'sendNo'])
const emit = defineEmits(['update:modelValue'])
const loading = ref(true)
const total = ref(0)
let baseColumns = reactive(columns.map((item) => ({ ...item, search: false })))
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
const close = () => {
  emit('update:modelValue', false)
}

const getList = () => {
  loading.value = true
  let queryParams = {}
  queryParams.sendNo = props.sendNo
  queryLogisticsList(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onMounted(() => {
  getList()
})
</script>
