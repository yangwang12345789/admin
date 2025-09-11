<template>
  <el-dialog
    :align-center="true"
    title="选择商品"
    :model-value="modelValue"
    width="1400px"
    append-to-body
    :close-on-click-modal="false"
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
      searchPaddingLeft="60px"
      ref="tableRef"
      rowKey="goodsId"
      @onChange="onChange"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #goodsStatus="scope">
        <EnumTag :mapping="appletGoodsStatusOptionsMapping" name="goodsStatus" :scope="scope" />
        <div
          v-show="scope.row && scope.row.operateRemark"
          class="link"
          @click="onViewReason(scope.row)"
        >
          查看原因
        </div>
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
      </template>
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" :disabled="disabled" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { columns } from './selectGoodsLibraryConstants'
import { appletGoodsStatusOptionsMapping } from '@/apis/applets/goods'
import { getLabelList } from '@/apis/applets/label'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import { getFirstList } from '@/apis/common'
import { capitalizeFirstLetter } from '@/utils'
import { useRoute } from 'vue-router'
const props = defineProps(['modelValue', 'parmasKey', 'fetchApi'])
const emit = defineEmits(['update:modelValue', 'onSuccess'])
const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const defaultParams = {
  pageNum: 1,
  pageSize: 10
}
const defaultParamsRef = ref(defaultParams)
let pagination = ref(defaultParams)
const searchFormRules = reactive({})

const onSizeChange = (val) => {
  pagination.value.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
  getList()
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}

const selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const disabled = computed(() => !selectTableRow.value.length)

const reset = (isNotNeedFetch) => {
  pagination.value = defaultParamsRef.value
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}

const getList = () => {
  loading.value = true
  const queryParams = getFormParams()

  if (route.query[props.parmasKey]) {
    queryParams[props.parmasKey] = route.query[props.parmasKey]
  }
  props.fetchApi(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
      if (
        ['grossMargin', 'oneCostPrice', 'mallGoodsPrice'].includes(item.name) &&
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

const submit = () => {
  let ids = selectTableRow.value.map((item) => item.miniMallGoodsId)

  close()
  emit('onSuccess', ids)
}
const close = () => {
  emit('update:modelValue', false)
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
/** 查询筛选标签列表 */
const getLabelListData = () => {
  getLabelList().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'labelId')
    baseColumns[_index].options = response.data.map((item) => ({
      label: item.labelName,
      value: item.labelId
    }))
  })
}
const onChange = (name, v) => {
  if (name === 'miniOneCid') {
    getSecondListData(v || '')
  }
}
onMounted(() => {
  getFirstListData()
  getLabelListData()
  getList()
})
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.remark {
  width: 180px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
