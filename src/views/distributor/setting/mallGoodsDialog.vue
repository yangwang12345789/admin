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
        <template v-if="scope.row.createTime">
          <div v-show="scope.row.createTime">{{ scope.row.createTime }}</div>
          <div>{{ scope.row.auditSuccessTime || '-' }}</div>
        </template>
        <template v-else>-</template>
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

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button type="primary" @click="handleAdd" :disabled="selectTableRow.length === 0"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>

  <template v-if="perfectGoodsFormDialogVisible">
    <perfectGoodsFormDialog
      :submitApi="perfectGoods"
      v-model="perfectGoodsFormDialogVisible"
      :data="perfectGoodsFormDialogData"
      :hasCountry="false"
      @onRefresh="onRefresh"
    />
  </template>
</template>
<script setup>
import { ref, reactive, onMounted, nextTick } from 'vue'
import { columns } from './goodsSingleConstants'
import perfectGoodsFormDialog from '@views/components/perfectGoodsFormDialog.vue'
import { perfectGoods } from '@/apis/goods/goodsParcel'
import { spuUseTypeOptionsMapping, goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { queryMoreMallPublicFromGoodsList } from '@/apis/distributor/setting'
import { getFirstList } from '@/apis/common'
import { capitalizeFirstLetter } from '@/utils'
import { ElMessage } from 'element-plus'
import { cloneDeep } from 'lodash'
const props = defineProps(['modelValue', 'data', 'fetchGoodsData', 'fetchGoodsApi'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])
const close = () => {
  emit('update:modelValue', false)
}

const onSelect = () => {
  close()
}
const loading = ref(true)
const total = ref(0)

const filteredNotActiveColumns = columns.filter((column) => {
  // 检查 isActive 是否为 true 或者不存在
  return column.isActive === false || typeof column.isActive === 'undefined'
})

let baseColumns = reactive(filteredNotActiveColumns)
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})
const searchFormRules = reactive({})
const cancleRef = ref({})
const selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const perfectGoodsFormDialogVisible = ref()
const perfectGoodsFormDialogData = ref()
const handleImproveInfo = (row) => {
  perfectGoodsFormDialogData.value = row
  perfectGoodsFormDialogVisible.value = true
}
const handleAdd = () => {
  const _filter = selectTableRow.value.filter((item) => item.goodsPerfectStatus === 1)
  if (_filter.length > 0) {
    ElMessage.error(`${_filter.map((item) => item.goodsName).join('，')} 完善商品信息`)
    return
  }

  emit(
    'onSubmit',
    selectTableRow.value.map((item) => ({ ...item, sort: 999999 }))
  )
  close()
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  tableRef.value?.clearSelection()
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  props
    .fetchGoodsApi(Object.assign(props.fetchGoodsData, queryParams, pagination), cancleRef)
    .then((response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0

        // 等数据渲染后自动选中需要勾选的行
        nextTick(() => {
          console.log('>>>props.data', props.data)

          list.value.forEach((row) => {
            props.data.forEach((item) => {
              if (item.goodsId === row.goodsId) {
                tableRef.value.toggleRowSelection(row, true)
              }
            })
          })
        })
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
        ['goodsStock', 'goodsSellPrice', 'grossMargin', 'oneCostPrice'].includes(item.name) &&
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

onMounted(() => {
  getFirstListData()
  getList()
})
</script>
<style lang="scss" scoped>
.name {
  margin-left: 30px;
}
</style>
