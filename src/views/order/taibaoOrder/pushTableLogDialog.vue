<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">推送记录</span>
        <span class="subtitle">{{ data.orderNo }}</span>
      </div>
    </template>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      @size-change="onSizeChange"
      @page-change="onPageChange"
    >
      <template #pushStatus="scope">
        <EnumTag :mapping="taiBaoPushStatusOptionsMapping" name="pushStatus" :scope="scope" />
      </template>
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { queryDaKaOrderPushLogList } from '@/apis/order/taibaoOrder'
import { taiBaoPushStatusOptionsMapping } from '@/apis/order/order'
import { onMounted, ref, reactive } from 'vue'
import { columns } from './pushTableLogConstants'

const props = defineProps(['modelValue', 'data', 'dakaId'])
const emit = defineEmits(['update:modelValue'])
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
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
  queryParams.dakaId = props.dakaId
  queryDaKaOrderPushLogList(Object.assign({}, queryParams, pagination)).then((response) => {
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
