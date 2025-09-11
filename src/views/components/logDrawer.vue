<template>
  <el-drawer
    :key="drawerKey"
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
        <span class="title">查看日志</span>
        <span>{{ data.title }}</span>
      </div>
    </template>
    <template #default>
      <PageWrapLayout>
        <TableWithSearchForm
          ref="tableRef"
          :loading="loading"
          :columns="baseColumns"
          :data="list"
          :total="total"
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
import { columns } from './logConstants'
const drawerKey = ref(Date.now())

const props = defineProps(['fetchApi', 'modelValue', 'params', 'data'])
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

  props.fetchApi(Object.assign({}, pagination, props.params)).then((response) => {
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
