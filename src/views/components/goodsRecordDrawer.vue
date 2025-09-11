<template>
  <el-drawer
    direction="rtl"
    :model-value="modelValue"
    size="80%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">商品变更记录</span>
        <span class="name">{{ data.subtitle }}</span>
      </div>
    </template>
    <template #default>
      <PageWrapLayout>
        <TableWithSearchForm
          :loading="loading"
          :columns="baseColumns"
          :data="list"
          :total="total"
          ref="tableRef"
          :pagination="pagination"
          @size-change="onSizeChange"
          @page-change="onPageChange"
        />
      </PageWrapLayout>
    </template>
    <template #footer>
      <div style="flex: auto; text-align: center">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-drawer>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './goodsRecordConstants'
import { queryOrderGoodsRecord } from '@/apis/project/deliveryOrder'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])
const close = () => {
  emit('update:modelValue', false)
}
const tableRef = ref()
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

const getList = () => {
  loading.value = true
  queryOrderGoodsRecord({ odId: props.data.odId }).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onBeforeMount(() => {
  getList()
})
</script>
