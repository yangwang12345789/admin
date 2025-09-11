<template>
  <el-dialog
    :align-center="true"
    title="防伪码列表"
    :model-value="modelValue"
    width="1000px"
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
      style="min-height: auto"
    >
      <template #usedStatus="scope">
        <EnumTag :mapping="usedStatusOptionsMapping" name="usedStatus" :scope="scope" />
      </template>
      <template #boxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.codeUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.codeNo"
        />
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
import { listSecurityCode, usedStatusOptionsMapping } from '@/apis/coffeemini/securityCode'
import { ref, reactive, onMounted, computed } from 'vue'
import { columns } from './codeListTableDialogConstants'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])
const loading = ref(true)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const total = ref(0)
const initParmas = { pageNum: 1, pageSize: 10 }
let pagination = reactive(initParmas)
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
  listSecurityCode(
    Object.assign({}, { batchNo: props.data.batchNo, codeNo: props.data.codeNo }, pagination)
  ).then((response) => {
    if (response.resCode === '200') {
      loading.value = false
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onMounted(() => {
  getList()
})
</script>
