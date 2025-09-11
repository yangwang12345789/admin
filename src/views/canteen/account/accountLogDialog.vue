<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box log-dialog"
  >
    <template #header>
      <div>
        <span class="title">账号记录</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form :inline="true" class="form_search" style="padding: 0; margin: 0">
      <el-form-item label="类型">
        <el-select
          v-model="pagination.operationType"
          placeholder="请选择类型"
          clearable
          size="small"
          @change="onSelectOperationType"
          style="width: 200px"
        >
          <el-option
            v-for="dict in logRecordOptions"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      ref="tableRef"
      :pagination="pagination"
      @size-change="onSizeChange"
      @page-change="onPageChange"
    >
      <template #operationType="scope">
        <EnumTag
          :mapping="logRecordOptionsMapping"
          name="operationType"
          :scope="scope"
          :isSpan="true"
        />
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
import { ref, reactive, onMounted } from 'vue'
import { columns } from './accountLogConstants'
import {
  queryCapitalRecordList,
  logRecordOptions,
  logRecordOptionsMapping
} from '@/apis/canteen/account'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])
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
const searchFormRules = reactive({})
const cancleRef = ref({})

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
  queryParams.canteenAccountId = props.data.canteenAccountId
  queryCapitalRecordList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}
const onSelectOperationType = (v) => {
  pagination.operationType = v || undefined
  pagination.pageNum = 1
  pagination.pageSize = 10
  getList()
}

onMounted(() => {
  getList()
})
</script>

<style scoped lang="scss">
.ellipsis {
  ellipsis: 240px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
<style lang="scss">
.log-dialog .project-table {
  height: 550px;
}
</style>
