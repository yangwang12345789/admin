<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :searchSpan="4"
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="batchNo"
      @selection-change="onSelectionChange"
      :pagination="pagination"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['coffeemini:securityCode:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >生成防伪码</el-button
        >

        <el-button
          v-hasPermi="['coffeemini:securityCode:export']"
          type="success"
          icon="download"
          size="small"
          :disabled="selectTableRow.length === 0 || exportLoading"
          @click="handleExport"
          :loading="exportLoading"
          >导出</el-button
        >
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['coffeemini:securityCode:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleView(scope.row)"
            >查看</el-button
          >
          <el-button
            v-hasPermi="['coffeemini:securityCode:use']"
            size="small"
            link
            type="primary"
            icon="folder-checked"
            @click="handleUseCode(scope.row)"
            >批量使用</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <securityCodeDetailDialog v-model="dialogVisible" :data="dialogData" @onRefresh="onRefresh" />
    </template>
    <template v-if="codeListTableDialogVisible">
      <codeListTableDialog
        v-model="codeListTableDialogVisible"
        :data="codeListTableDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, nextTick } from 'vue'
import { columns } from './constants'
import { listSecurityBus, batchUseSecurityCode } from '@/apis/coffeemini/securityCode'
import securityCodeDetailDialog from '@views/coffeemini/securityCode/securityCodeDetailDialog.vue'
import codeListTableDialog from '@views/coffeemini/securityCode/codeListTableDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { onCommonExport } from '@/utils'
import { useRoute } from 'vue-router'
defineOptions({
  name: 'SecurityCodeList'
})
const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = { pageNum: 1, pageSize: 10 }
let pagination = reactive(initParmas)
let selectTableRow = ref([])
const tableRef = ref()
const onSelectionChange = (val) => {
  selectTableRow.value = val[0] ? [val[0]] : []
  if (val.length > 1) {
    tableRef.value?.clearSelection()
    tableRef.value?.toggleRowSelection(val.pop())
  }
}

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
const handleAdd = () => {
  dialogData.value = {}
  dialogVisible.value = true
}
const codeListTableDialogVisible = ref(false)
let codeListTableDialogData = ref({})
const handleView = (row) => {
  codeListTableDialogData.value = row
  codeListTableDialogVisible.value = true
}

const exportLoading = ref(false)
const handleExport = () => {
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams: {
      batchNo: selectTableRow.value[0]?.batchNo
    },
    url: '/admin/coffeeSecurityCode/exportSecurityCodeByBatchNo',
    confirmTitle: '是否确认导出防伪码列表?',
    downloadTitle: '防伪码列表'
  })
}
/** 批量使用按钮操作 */
const handleUseCode = (row) => {
  ElMessageBox.confirm('是否确认批量使用?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchUseSecurityCode(row.batchNo).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('批量使用成功')
        onRefresh()
      }
    })
  })
}

const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const reset = (isNotNeedFetch) => {
  pagination = initParmas
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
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

const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listSecurityBus(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
