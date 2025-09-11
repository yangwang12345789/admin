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
      rowKey="cardId"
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
          v-hasPermi="['coffeemini:scratchCardCode:editDate']"
          type="primary"
          icon="clock"
          size="small"
          :disabled="!multiple"
          @click="handleEditDate"
          >修改有效期
        </el-button>
        <el-button
          v-hasPermi="['coffeemini:scratchCardCode:remark']"
          type="primary"
          icon="clock"
          size="small"
          :disabled="!multiple"
          @click="handleEditRemark"
          >批量备注
        </el-button>

        <el-button
          v-hasPermi="['coffeemini:scratchCardCode:active']"
          type="success"
          size="small"
          icon="folder-checked"
          :disabled="!multiple"
          @click="handleActiveCard"
          >批量激活
        </el-button>

        <el-button
          v-hasPermi="['coffeemini:scratchCardCode:disActive']"
          type="warning"
          icon="folder-delete"
          size="small"
          :disabled="!multiple"
          @click="handleDisActiveCard"
          >批量关闭
        </el-button>

        <el-button
          v-hasPermi="['coffeemini:scratchCardCode:canceled']"
          type="danger"
          icon="document-delete"
          size="small"
          :disabled="!multiple"
          @click="handleBatchCanceled"
          >批量作废
        </el-button>

        <el-button
          v-hasPermi="['coffeemini:scratchCardCode:export']"
          type="primary"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>

      <template #cardStatus="scope">
        <EnumTag :mapping="cardStatusOptionsMapping" name="cardStatus" :scope="scope" />
      </template>
      <template #canceledStatus="scope">
        <EnumTag :mapping="canceledStatusOptionsMapping" name="canceledStatus" :scope="scope" />
      </template>

      <template #scratchOffAwardLevel="scope">
        <EnumTag :mapping="awardLevelOptionsMapping" name="scratchOffAwardLevel" :scope="scope" />
      </template>

      <template #boxUrl="scope">
        <ImagePreviewDialog
          v-if="scope.row && scope.row.cardUrl"
          :isQr="true"
          :file="{
            fileUrl: scope.row.cardUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.cardNo"
        />
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <ViewLogButton
            :data="{
              ...scope.row,
              title: scope.row.cardNo
            }"
            :params="{
              cardId: scope.row.cardId
            }"
            :fetchApi="queryCardLogList"
            :isLink="false"
          />
        </div>
      </template>
    </TableWithSearchForm>

    <template v-if="createCardFormDialogVisible">
      <createCardFormDialog
        v-model="createCardFormDialogVisible"
        :data="createCardFormDialogData"
        type="editDate"
        :submitApi="updateBatchLimitTimeCardTemp"
        title="修改有效期"
        @onRefresh="onRefresh"
      >
        <template #default="form">
          <el-form-item label="备注" prop="cardRemark">
            <Input v-model="form.form.cardRemark" type="textarea" placeholder="请输入备注" />
          </el-form-item>
        </template>
      </createCardFormDialog>
    </template>
    <template v-if="remarkFormDialogVisible">
      <remarkFormDialog
        :submitApi="batchRemark"
        v-model="remarkFormDialogVisible"
        :data="remarkFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, nextTick } from 'vue'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import remarkFormDialog from '@views/components/remarkFormDialog.vue'
import { columns } from './codeConstants'
import { onCommonExport } from '@/utils'
import {
  queryCardList,
  cardStatusOptionsMapping,
  canceledStatusOptionsMapping,
  awardLevelOptionsMapping,
  cardCodeBatchActive,
  cardCodeBatchDisActive,
  updateBatchLimitTimeCardTemp,
  cardCodeBatchCanceled
} from '@/apis/coffeemini/scratchCard'

import { queryCardLogList, batchRemark } from '@/apis/coffeemini/card'
import { useRouter } from 'vue-router'
import { ElMessageBox } from 'element-plus'
const router = useRouter()

defineOptions({
  name: 'CoffeeCode'
})
const props = defineProps({
  cardTempId: {
    type: Number
  },
  cardType: {
    type: Number
  }
})

const loading = ref(true)
const total = ref(0)
const filterExchangeColumns = columns.filter((column) => {
  // 检查 isActive 是否为 true 或者不存在
  return column.cardType === 1 || typeof column.cardType === 'undefined'
})

const filterStoreColumns = columns.filter((column) => {
  // 检查 isActive 是否为 true 或者不存在
  return column.cardType === 2 || typeof column.cardType === 'undefined'
})

const filterCardColumns = columns.filter((column) => {
  // 检查 isActive 是否为 true 或者不存在
  return column.cardType === 0 || typeof column.cardType === 'undefined'
})

let baseColumns = reactive(
  props.cardType === 2
    ? filterStoreColumns
    : props.cardType === 1
      ? filterExchangeColumns
      : filterCardColumns
)
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})
const searchFormRules = reactive({})
const allIds = ref([]) // 后端返回的所有数据ID集合
const selectedIds = ref(new Set()) // 当前选中ID集合（使用Set去重）
const multiple = computed(() => !!selectedIds.value.size)

const isAllSelected = computed(() => {
  return allIds.value.length > 0 && selectedIds.value.size === allIds.value.length
})

// 半选状态：当前页部分选中时为true
const isIndeterminate = computed(() => {
  const currentSelected = list.value.filter((row) => selectedIds.value.has(row.cardId)).length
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
  if (selectedIds.value.has(row.cardId)) {
    selectedIds.value.delete(row.cardId) // 取消选中时移除
  } else {
    selectedIds.value.add(row.cardId) // 选中时添加
  }
}

// 当前页全选/取消全选事件处理（Table内置全选按钮触发）
const handleSelectAll = (selection) => {
  const currentPageIds = list.value.map((row) => row.cardId)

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
      list.value.forEach((row) => {
        // 根据selectedIds设置当前行是否选中
        tableRef.value?.toggleRowSelection(row, selectedIds.value.has(row.cardId))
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

const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()

const handleEditDate = () => {
  const ids = Array.from(selectedIds.value)
  createCardFormDialogData.value = {
    cardIdList: ids
  }
  createCardFormDialogVisible.value = true
}
const remarkFormDialogVisible = ref(false)
const remarkFormDialogData = ref()

const handleEditRemark = () => {
  const ids = Array.from(selectedIds.value)
  remarkFormDialogData.value = {
    cardIdList: ids
  }
  remarkFormDialogVisible.value = true
}

const handleActiveCard = () => {
  const ids = Array.from(selectedIds.value)
  ElMessageBox.confirm(`是否确认批量激活，选择总条数：${selectedIds.value.size}`, '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    cardCodeBatchActive(ids).then((response) => {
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
  const ids = Array.from(selectedIds.value)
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
      cardIdList: ids,
      cardRemark: value
    }
    cardCodeBatchDisActive(data).then((response) => {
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
  const ids = Array.from(selectedIds.value)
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
      cardIdList: ids,
      cardRemark: value
    }
    cardCodeBatchCanceled(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量作废成功条数：${response.data.updateCount}`, `批量作废结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.cardTempId = props.cardTempId
  exportLoading.value = true

  ElMessageBox.prompt('', '导出', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputPlaceholder: '请设置导出文件密码',
    inputType: 'input',
    inputValidator: (v) => {
      return !!v
    },
    inputErrorMessage: '密码不能为空'
  })
    .then(({ value }) => {
      queryParams.password = value

      onCommonExport({
        onSuccess: () => {
          exportLoading.value = false
        },
        queryParams,
        isXlsx: true,
        url: '/admin/coffeeScratchOffCard/card/exportCoffeeMiniScratchOffCard ',
        downloadTitle: '线下刮刮卡券列表'
      })
    })
    .catch((action) => {
      if (action === 'cancel') {
        exportLoading.value = false
      }
    })
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.cardTempId = props.cardTempId
  return queryCardList(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.page?.list || []
      total.value = response.data?.page?.totalCount || 0
      allIds.value = response.data?.cardIdList || []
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
      } else if (item.name === 'cardNo' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.minCardNo = item?.value?.[0]
        searchParams.maxCardNo = item?.value?.[1]
        delete searchParams.cardNo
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
const getColumnsCode = () => {
  const cardType = props.cardType
  const _index = baseColumns.findIndex((item) => item.name === 'cardCode')

  if (cardType === '0') {
    baseColumns[_index].hidden = false
  }
  if (cardType === '1') {
    baseColumns[_index].hidden = false
  }
  if (cardType === '2') {
    baseColumns[_index].hidden = true
  }
}
onMounted(() => {
  getList()
  getColumnsCode()
})
</script>
