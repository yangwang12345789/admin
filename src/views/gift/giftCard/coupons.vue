<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      ref="tableRef"
      searchPaddingLeft="24px"
      rowKey="boxId"
      @handleSelect="handleSelect"
      @handleSelectAll="handleSelectAll"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #pagination>
        <el-checkbox
          v-model="isAllSelected"
          :indeterminate="isIndeterminate"
          @change="toggleSelectAll"
        >
          全选
        </el-checkbox>
      </template>
      <template #btn>
        <el-button
          v-hasPermi="['gift:coupons:editDate']"
          type="primary"
          icon="clock"
          size="small"
          :disabled="!multiple"
          @click="handleEditDate"
          >修改礼券
        </el-button>

        <el-button
          v-hasPermi="['gift:coupons:active']"
          type="success"
          icon="folder-checked"
          :disabled="!multiple"
          size="small"
          @click="handleActiveCard"
          >批量激活
        </el-button>

        <el-button
          v-hasPermi="['gift:coupons:disActive']"
          type="warning"
          icon="folder-delete"
          :disabled="!multiple"
          size="small"
          @click="handleDisActiveCard"
          >批量关闭
        </el-button>

        <el-button
          v-hasPermi="['gift:coupons:canceled']"
          type="danger"
          icon="document-delete"
          :disabled="!multiple"
          size="small"
          @click="handleBatchCanceled"
          >批量作废
        </el-button>

        <el-button
          v-hasPermi="['gift:coupons:teml']"
          type="primary"
          icon="refresh"
          :disabled="!multiple"
          size="small"
          @click="handleBatchTeml"
          >变更模版
        </el-button>

        <el-button
          v-hasPermi="['gift:coupons:exportCode']"
          type="primary"
          icon="download"
          @click="handleExport"
          :loading="exportCodeLoading"
          size="small"
          >礼券打印导出</el-button
        >

        <el-button
          v-hasPermi="['gift:coupons:export']"
          type="primary"
          icon="download"
          @click="handleDataExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          size="small"
          >礼券数据导出</el-button
        >
      </template>
      <template #boxFrom="scope">
        <EnumTag :mapping="boxFromOptionsMapping" name="boxFrom" :scope="scope" :isSpan="true" />
      </template>
      <template #usedStatus="scope">
        <EnumTag :mapping="usedStatusOptionsMapping" name="usedStatus" :scope="scope" />
      </template>
      <template #boxStatus="scope">
        <EnumTag :mapping="boxStatusOptionsMapping" name="boxStatus" :scope="scope" />
      </template>
      <template #previewBoxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.previewBoxUrl,
            fileName: '查看预览二维码'
          }"
          :subtitle="scope.row.boxId + ''"
        />
      </template>
      <template #boxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.boxUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.boxId + ''"
        />
      </template>
      <template #operation="scope">
        <ViewLogButton
          :data="{
            ...scope.row,
            title: scope.row.boxId
          }"
          :params="{
            boxId: scope.row.boxId
          }"
          :fetchApi="queryBoxLog"
          :isLink="false"
        />
      </template>
    </TableWithSearchForm>
    <template v-if="createGiftCardDialogVisible">
      <createGiftCardDialog
        title="修改礼券"
        :hasRemark="true"
        v-model="createGiftCardDialogVisible"
        :data="createGiftCardDialogData"
        type="editDate"
        @onRefresh="onRefresh"
      />
    </template>

    <template v-if="couponUpdateTemplateFormDialogVisible">
      <couponUpdateTemplateFormDialog
        v-model="couponUpdateTemplateFormDialogVisible"
        :data="couponUpdateTemplateFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, computed, onMounted, nextTick } from 'vue'
import createGiftCardDialog from '@views/gift/components/createGiftCardDialog.vue'
import couponUpdateTemplateFormDialog from '@views/gift/giftCard/couponUpdateTemplateFormDialog.vue'
import { columns } from './couponsConstants'
import { onCommonExport, capitalizeFirstLetter } from '@/utils'
import { ElMessageBox, ElMessage } from 'element-plus'
import {
  listCard,
  boxFromOptionsMapping,
  usedStatusOptionsMapping,
  boxStatusOptionsMapping,
  batchActiveCard,
  batchDisActiveCard,
  batchCanceled,
  queryBoxLog
} from '@/apis/gift/giftCard'
import { useRouter } from 'vue-router'
const props = defineProps(['mallName', 'boxTempId'])
const router = useRouter()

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

const allIds = ref([]) // 后端返回的所有数据ID集合
const selectedIds = ref(new Set()) // 当前选中ID集合（使用Set去重）
const multiple = computed(() => !!selectedIds.value.size)

const isAllSelected = computed(() => {
  return allIds.value.length > 0 && selectedIds.value.size === allIds.value.length
})

// 半选状态：当前页部分选中时为true
const isIndeterminate = computed(() => {
  const currentSelected = list.value.filter((row) => selectedIds.value.has(row.boxId)).length
  return currentSelected > 0 && currentSelected < list.value.length
})

const resetSelection = () => {
  // 1. 清空选中ID集合
  selectedIds.value.clear()
  tableRef.value?.clearSelection()
  // 2. 同步当前页勾选状态（关键：必须等待DOM更新）
  nextTick(() => {
    list.value.forEach((row) => {
      tableRef.value?.toggleRowSelection(row, false) // 强制设置为未选中
    })
  })
}
// 单行选中/取消选中事件处理
const handleSelect = (selection, row) => {
  if (selectedIds.value.has(row.boxId)) {
    selectedIds.value.delete(row.boxId) // 取消选中时移除
  } else {
    selectedIds.value.add(row.boxId) // 选中时添加
  }
}

// 当前页全选/取消全选事件处理（Table内置全选按钮触发）
const handleSelectAll = (selection) => {
  const currentPageIds = list.value.map((row) => row.boxId)

  if (selection.length === currentPageIds.length) {
    // 全选当前页：将当前页所有ID添加到selectedIds
    currentPageIds.forEach((id) => selectedIds.value.add(id))
  } else {
    // 取消全选当前页：移除当前页所有ID
    currentPageIds.forEach((id) => selectedIds.value.delete(id))
  }
}

// 自定义全选按钮点击事件处理
const toggleSelectAll = () => {
  if (isAllSelected.value) {
    // 取消全选：清空所有选中ID
    selectedIds.value.clear()
  } else {
    // 全选：将所有后端ID添加到选中集合
    allIds.value.forEach((id) => selectedIds.value.add(id))
  }

  // 关键：同步当前页的选中状态（必须等待DOM更新）
  nextTick(() => {
    list.value.forEach((row) => {
      tableRef.value?.toggleRowSelection(row, isAllSelected.value)
    })
  })
}

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList().then(() => {
    // 3. 关键：下一帧同步Table选中状态（确保DOM更新后执行）
    nextTick(() => {
      console.log(3333, selectedIds.value)
      list.value.forEach((row) => {
        // 根据selectedIds设置当前行是否选中
        tableRef.value?.toggleRowSelection(row, selectedIds.value.has(row.boxId))
      })
    })
  })
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  resetSelection()
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  resetSelection()
  if (!isNotNeedFetch) getList()
}

const createGiftCardDialogVisible = ref(false)
const createGiftCardDialogData = ref()
const handleEditDate = () => {
  const ids = Array.from(selectedIds.value)
  createGiftCardDialogData.value = {
    boxIdList: ids
  }
  createGiftCardDialogVisible.value = true
}
const handleActiveCard = () => {
  const boxIdList = Array.from(selectedIds.value)
  ElMessageBox.confirm(`是否确认批量激活，选择总条数：${selectedIds.value.size}`, '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchActiveCard(boxIdList).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量激活成功条数：${response.data.updateCount}`, `批量激活结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = () => {
  const boxIdList = Array.from(selectedIds.value)
  ElMessageBox.prompt(`选择总条数：${selectedIds.value.size}`, '是否确认批量关闭礼券', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入备注',
    inputErrorMessage: '备注不能为空',
    inputValidator: (v) => {
      return !!v
    }
  }).then(({ value }) => {
    const data = {
      boxIdList: boxIdList,
      operateRemark: value
    }
    batchDisActiveCard(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量关闭成功条数：${response.data.updateCount}`, `批量关闭结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}
const handleBatchCanceled = () => {
  const boxIdList = Array.from(selectedIds.value)
  ElMessageBox.prompt(`选择总条数：${selectedIds.value.size}`, '是否确认批量作废礼券', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入备注',
    inputErrorMessage: '备注不能为空',
    inputValidator: (v) => {
      return !!v
    }
  }).then(({ value }) => {
    const data = {
      boxIdList: boxIdList,
      operateRemark: value
    }
    batchCanceled(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量作废成功条数：${response.data.updateCount}`, `批量作废结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}
const couponUpdateTemplateFormDialogVisible = ref(false)
const couponUpdateTemplateFormDialogData = ref()
const handleBatchTeml = () => {
  const boxIdList = Array.from(selectedIds.value)
  couponUpdateTemplateFormDialogData.value = {
    boxIdList
  }
  couponUpdateTemplateFormDialogVisible.value = true
}
const exportLoading = ref(false)
const handleDataExport = () => {
  let queryParams = getFormParams()
  queryParams.boxTempId = props.boxTempId
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    isXlsx: true,
    queryParams,
    url: '/admin/box/boxCard/exportBoxDataListExcel',
    confirmTitle: '是否确认导出所有礼券数据?',
    downloadTitle: '礼券数据导出'
  })
}
const exportCodeLoading = ref(false)
const handleExport = () => {
  let queryParams = getFormParams()
  queryParams.boxTempId = props.boxTempId
  exportCodeLoading.value = false
  onCommonExport({
    onSuccess: () => {
      exportCodeLoading.value = false
    },
    isXlsx: true,
    queryParams,
    url: '/admin/box/boxCard/exportBoxListExcel',
    confirmTitle: '是否确认导出所有礼券列表数据?',
    downloadTitle: '礼券打印导出'
  })
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.boxTempId = props.boxTempId
  return listCard(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.page?.list || []
      total.value = response.data?.page?.totalCount || 0
      allIds.value = response.data?.boxIdList || []
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
      } else if (
        ['boxId', 'boxUsablePrice'].includes(item.name) &&
        (item?.value?.[0] >= 0 || item?.value?.[1] >= 0)
      ) {
        searchParams[`min${capitalizeFirstLetter(item.name)}`] = item?.value[0]
        searchParams[`max${capitalizeFirstLetter(item.name)}`] = item?.value[1]
        delete searchParams[item.name]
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

onMounted(() => {
  getList()
})
</script>
