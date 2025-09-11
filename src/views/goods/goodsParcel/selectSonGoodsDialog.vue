<template>
  <el-dialog
    :align-center="true"
    title="添加子商品"
    :model-value="modelValue"
    width="1200px"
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
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="goodsId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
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
import { ref, reactive, computed, onMounted } from 'vue'
import { columns } from './selectSonGoodsConstants'
import { ElMessage } from 'element-plus'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { listGoods, getGoods } from '@/apis/goods/goods'

const props = defineProps(['modelValue', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onSuccess'])
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const defaultParams = {
  pageNum: 1,
  pageSize: 10,
  goodsStatus: 3,
  oneSendType: 1,
  goodsType: 0
}
let pagination = ref(defaultParams)
const defaultParamsRef = ref(defaultParams)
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
const selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const disabled = computed(() => !selectTableRow.value.length)
const reset = (isNotNeedFetch) => {
  pagination.value = defaultParamsRef.value
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listGoods(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}

const submit = async () => {
  const selection = selectTableRow.value
  const isExist = selection.some((group) => group.goodsPerfectStatus === 1)
  if (isExist) {
    ElMessage.error('请先完善单品信息')
    return
  }
  let goodsParcelList = []
  await Promise.all(selection.map((item, index) => getGoods(item.goodsId))).then((result) => {
    result.forEach((response, index) => {
      goodsParcelList.push({
        ...response.data,
        skuId: response.data.goodsSkuList[0].skuId,
        cateVals: response.data.goodsSkuList[0].cateVals,
        childGoodsId: response.data.goodsId,
        skuNum: 0,
        skuChooseStatus: 1
      })
    })
  })
  console.log('goodsParcelList', goodsParcelList)
  close()
  emit('onSuccess', goodsParcelList)
}
const close = () => {
  emit('update:modelValue', false)
}

onMounted(() => {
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
