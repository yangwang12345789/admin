<template>
  <el-dialog
    :key="diialogKey"
    :align-center="true"
    :title="data.currentGoodsType === 'edit' ? '编辑商品' : '添加子商品'"
    :model-value="modelValue"
    v-if="modelValue"
    width="1200px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
    class="my-dialog"
    :destroy-on-close="true"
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
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>
      <template #oneSendType="scope">
        <EnumTag
          :mapping="oneSendTypeOptionsMapping"
          name="oneSendType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #goodsRemark="scope">
        <p class="remark" @click="handleGoodsRemark(scope.row?.goodsRemark, '发货内容')">
          {{ scope.row?.goodsRemark || '-' }}
        </p>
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
import { columns } from './selectGoodsConstants'
import { listGoods, oneSendTypeOptionsMapping } from '@/apis/goods/goods'
import { ElMessageBox } from 'element-plus'
import { pick } from 'lodash'
const diialogKey = ref(Date.now())

let props = defineProps({
  data: {
    type: Object,
    default: {}
  },
  searchParams: {
    type: Object,
    default: {}
  },
  modelValue: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:modelValue', 'onSuccess'])
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const defaultParams = {
  pageNum: 1,
  pageSize: 10,
  oneSendType: props.searchParams.oneSendType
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
  selectTableRow.value = val[0] ? [val[0]] : []
  if (val.length > 1) {
    tableRef.value?.clearSelection()
    tableRef.value?.toggleRowSelection(val.pop())
  }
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
const handleGoodsRemark = (val, title) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, title, {
    confirmButtonText: '关闭',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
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

const submit = () => {
  const originData = pick(props.data, [
    'boxNo',
    'projectSchemeId',
    'projectId',
    'salesRemark',
    'schemeName',
    'schemeSalesPrice',
    'schemeCostPrice',
    'schemeDetail',
    'schemeNum',
    'schemeRemark',
    'sendType'
  ])
  // 商品不可代发，发货类型只能是集采

  let addGoodsObj = {
    ...selectTableRow.value?.[0],
    ...originData,
    goodsNum: 1,
    sendType: selectTableRow.value?.[0].oneSendType === 2 ? 1 : originData.sendType,
    projectGoodsId: props.type === 'edit' ? props.data.projectGoodsId : '',
    initOneSupPrice: selectTableRow.value?.[0].spuOneSupPrice,
    initMtSupPrice: selectTableRow.value?.[0].spuMtSupPrice
  }

  close()
  emit('onSuccess', addGoodsObj)
}
const close = () => {
  tableRef.value?.resetForm()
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
  margin: 0;
}
</style>
