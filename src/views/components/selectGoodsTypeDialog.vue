<template>
  <el-dialog
    :align-center="true"
    title="选择商品"
    :model-value="modelValue"
    width="80%"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog"
  >
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="1"
      :hasExpand="true"
      class="table"
      ref="tableRef"
      searchPaddingLeft="24px"
      rowKey="goodsId"
      @onChange="onChange"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>

      <template #spuUseType="scope">
        <EnumTag :mapping="spuUseTypeOptionsMapping" name="spuUseType" :scope="scope" />
      </template>
      <template #goodsCreateTime="scope">
        <div v-show="scope.row.createTime">{{ scope.row.createTime }}</div>
        <div>{{ scope.row.auditSuccessTime || '-' }}</div>
      </template>
      <template #operation="scope">
        <el-button
          v-if="scope.row.goodsPerfectStatus == 1"
          size="small"
          type="primary"
          link
          icon="edit"
          @click="handleImproveInfo(scope.row)"
          >完善信息</el-button
        >
      </template>
    </TableWithSearchForm>
    <template v-if="perfectGoodsFormDialogVisible">
      <perfectGoodsFormDialog
        :submitApi="perfectGoods"
        v-model="perfectGoodsFormDialogVisible"
        :data="perfectGoodsFormDialogData"
        :hasCountry="false"
        @onRefresh="onRefresh"
      />
    </template>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button
          type="primary"
          :loading="isLoadingSubmit"
          :disabled="!isSelect"
          @click="onSubmitForm"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, reactive, onBeforeMount, onMounted, computed, onUnmounted } from 'vue'
import { columns } from './goodsSingleConstants'
import perfectGoodsFormDialog from '@views/components/perfectGoodsFormDialog.vue'
import {
  spuUseTypeOptionsMapping,
  goodsTypeOptionsMapping,
  listMallFromGoods
} from '@/apis/gift/coupon'
import { perfectGoods } from '@/apis/goods/goodsParcel'
import { capitalizeFirstLetter } from '@/utils'
import { getFirstList } from '@/apis/common'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'submitApi', 'searchApi', 'goodsIdKey'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const isLoadingSubmit = ref(false)

const loading = ref(true)
const total = ref(0)
const filteredActiveColumns = columns.filter((column) => {
  // 检查 isActive 是否为 true 或者不存在
  return column.isActive === true || typeof column.isActive === 'undefined'
})
const filteredNotActiveColumns = columns.filter((column) => {
  // 检查 isActive 是否为 true 或者不存在
  return column.isActive === false || typeof column.isActive === 'undefined'
})

let baseColumns = reactive(
  props.data.mallActiveId ? filteredActiveColumns : filteredNotActiveColumns
)
let list = ref([])
const initParams = {
  pageNum: 1,
  pageSize: 10
}
const initParamsRef = ref(initParams)
let pagination = ref(initParams)
const searchFormRules = reactive({})
const cancleRef = ref({})
const selectRow = ref([])
const onSelectionChange = (val) => {
  selectRow.value = val
}

const isSelect = computed(() => selectRow.value.length > 0)

const onSizeChange = (val) => {
  pagination.value.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination.value = initParamsRef.value
  if (!isNotNeedFetch) getList()
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectRow.value = []
}

const onSubmit = () => {
  getList()
}

const perfectGoodsFormDialogVisible = ref()
const perfectGoodsFormDialogData = ref()
const handleImproveInfo = (row) => {
  perfectGoodsFormDialogData.value = { goodsId: row.goodsId }
  perfectGoodsFormDialogVisible.value = true
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  queryParams.mallId = props.data.mallId
  if (props.data.mallActiveId) {
    queryParams.mallActiveId = props.data.mallActiveId
  }
  let func = props.searchApi || listMallFromGoods
  func(Object.assign({}, queryParams, pagination.value), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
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
      } else if (item.name === 'auditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startAuditTime = item?.value?.[0]
        searchParams.endAuditTime = item?.value?.[1]
        delete searchParams.auditTime
      } else if (
        ['grossMargin', 'oneCostPrice', 'goodsSellPrice', 'mallGoodsPrice'].includes(item.name) &&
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

const getFirstListData = () => {
  getFirstList({
    type: 1
  }).then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'cidOne')
    baseColumns[_index].options = response.data.categoryList.map((item) => ({
      label: item.cidName,
      value: item.cid
    }))
  })
}

const getSecondListData = (value) => {
  const _index = baseColumns.findIndex((item) => item.name === 'cidTwo')
  if (!value) {
    baseColumns[_index].options = []
    baseColumns[_index].value = undefined
    return
  }

  getFirstList({
    type: 2,
    parentId: value
  }).then((response) => {
    baseColumns[_index].options = [{ label: '全部', value: '' }].concat(
      response.data.categoryList.map((item) => ({
        label: item.cidName,
        value: item.cid
      }))
    )
  })
}

const onChange = (name, v) => {
  if (name === 'cidOne') {
    getSecondListData(v || '')
  }
}

const close = () => {
  tableRef.value?.resetForm()
  const _index = baseColumns.findIndex((item) => item.name === 'cidTwo')

  baseColumns[_index].options = []
  baseColumns[_index].value = undefined

  emit('update:modelValue', false)
}

const onSubmitForm = () => {
  const _goodsIdKey = props.goodsIdKey || 'goodsId'
  let data = {
    [_goodsIdKey + 'List']: selectRow.value.map((item) => item[_goodsIdKey]),
    mallId: props.data.mallId
  }
  if (props.data.mallActiveId) {
    data.mallActiveId = props.data.mallActiveId
  }

  props.submitApi(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('新增成功')
      isLoadingSubmit.value = false

      close()
      emit('onRefresh')
    }
  })
}

onBeforeMount(() => {
  getFirstListData()
})

onMounted(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.name {
  margin-left: 30px;
}
</style>
