<template>
  <PageWrapLayout>
    <TabTable
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :tabsData="tabsData"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      ref="tableRef"
      searchPaddingLeft="24px"
      rowKey="cardId"
      :tabsOptions="unRelevanceOptions"
      :tabActiveName="tabActiveName"
      @tabClick="onTabClick"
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
          v-hasPermi="['coffeemini:unRelevance:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >新增</el-button
        >

        <el-button
          v-hasPermi="['coffeemini:unRelevance:relation']"
          type="success"
          icon="paperclip"
          size="small"
          :disabled="!multiple"
          @click="handleRelation"
          >关联模板</el-button
        >

        <el-button
          v-hasPermi="['coffeemini:unRelevance:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #cardType="scope">
        <EnumTag :mapping="coffeeCardTypeOptionsMapping" name="cardType" :scope="scope" />
      </template>
      <template #cardStatus="scope">
        <EnumTag :mapping="cardStatusOptionsMapping" name="cardStatus" :scope="scope" />
      </template>
    </TabTable>

    <template v-if="unRelevanceDetailDialogVisible">
      <unRelevanceDetailDialog
        v-model="unRelevanceDetailDialogVisible"
        :type="type"
        :data="{}"
        @onRefresh="onRefresh"
      />
    </template>

    <template v-if="unRelevanceTemplateDialogVisible">
      <unRelevanceTemplateDialog
        v-model="unRelevanceTemplateDialogVisible"
        :data="unRelevanceTemplateDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed, nextTick } from 'vue'
import unRelevanceDetailDialog from '@views/coffeemini/unRelevance/unRelevanceDetailDialog.vue'
import unRelevanceTemplateDialog from '@views/coffeemini/unRelevance/unRelevanceTemplateDialog.vue'
import { columns } from './constants'
import { onCommonExport } from '@/utils'
import { listUnRelevanceCard, unRelevanceOptions } from '@/apis/coffeemini/unRelevance'
import { coffeeCardTypeOptionsMapping, cardStatusOptionsMapping } from '@/apis/coffeemini/card'
import { ElMessage } from 'element-plus'

defineOptions({
  name: 'CoffeeminiUnRelevance'
})
let tabsData = reactive({})
const tabActiveName = ref('exchangeCardNum')
const cancleRef = ref({})
const onTabClick = (tab) => {
  resetSelection()
  const _filter = unRelevanceOptions.find((item) => item.name === tab.paneName)
  pagination = {
    pageNum: 1,
    pageSize: 10,
    cardType: _filter.value !== '' ? _filter.value : undefined
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  getList()
}
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10,
  cardType: 0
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
    pageSize: 10,
    cardType: pagination.cardType
  }
  resetSelection()
  if (!isNotNeedFetch) getList()
}

const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.cardType = pagination.cardType
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    isXlsx: true,
    queryParams,
    url: '/admin/coffeeMiniCard/unRelevanceCard/exportCardList ',
    confirmTitle: '是否确认导出未关联卡券列表数据?',
    downloadTitle: '未关联卡券'
  })
}
// 新增
const type = ref()
const unRelevanceDetailDialogVisible = ref(false)
const handleAdd = () => {
  type.value = 'view'
  unRelevanceDetailDialogVisible.value = true
}

const unRelevanceTemplateDialogVisible = ref(false)
const unRelevanceTemplateDialogData = ref(false)
const handleRelation = () => {
  unRelevanceTemplateDialogData.value = {
    cardIdList: Array.from(selectedIds.value),
    cardType: pagination.cardType
  }

  unRelevanceTemplateDialogVisible.value = true
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  return listUnRelevanceCard(Object.assign({}, queryParams, pagination), cancleRef).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.page?.list || []
        total.value = response.data?.page?.totalCount || 0
        allIds.value = response.data?.cardIdList || []
        tabsData = response.data.cardTypeCountVO || {}
      }
    }
  )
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

onActivated(() => {
  getList()
})
</script>
