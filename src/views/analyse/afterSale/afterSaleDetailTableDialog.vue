<template>
  <el-dialog
    :align-center="true"
    title="客诉类型"
    :model-value="modelValue"
    width="600px"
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
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      label-width="100px"
    >
      <template #operation="scope">
        <el-button size="small" type="primary" link @click="handleViewDetails(scope.row)"
          >查看明细</el-button
        >
      </template>
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="dialogVisible">
    <afterSaleTypeDetailTableDialog
      v-model="dialogVisible"
      :data="dialogData"
      :afterSaleTypeOptions="afterSaleTypeOptions"
      @onRefresh="getList"
    />
  </template>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { columns } from './afterSaleDetailTableconstants'
import afterSaleTypeDetailTableDialog from '@views/analyse/afterSale/afterSaleTypeDetailTableDialog.vue'
import { listAfterSaleAnalysisBySup } from '@/apis/analyse/index'
const props = defineProps(['modelValue', 'data', 'afterSaleTypeOptions'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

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

const dialogVisible = ref(false)
let dialogData = ref({})
const handleViewDetails = (row) => {
  dialogData.value = {
    ...props.data,
    afterSalesType: row.afterSalesType
  }
  dialogVisible.value = true
}
const getList = () => {
  loading.value = true
  let queryParams = props.data
  listAfterSaleAnalysisBySup(Object.assign({}, pagination, queryParams)).then((response) => {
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
