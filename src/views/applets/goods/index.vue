<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :hasExpand="true"
      ref="tableRef"
      searchPaddingLeft="50px"
      rowKey="miniMallGoodsId"
      @onChange="onChange"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['applets:goods:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd()"
          >新增
        </el-button>

        <el-button
          v-hasPermi="['applets:goods:connect']"
          type="success"
          icon="top"
          size="small"
          :disabled="!multiple"
          @click="handleBatchConnect"
          >上架</el-button
        >

        <el-button
          v-hasPermi="['applets:goods:disConnect']"
          type="warning"
          icon="bottom"
          size="small"
          :disabled="!multiple"
          @click="handleDisBatchConnect"
          >下架</el-button
        >

        <el-button
          v-hasPermi="['applets:goods:delBatch']"
          type="danger"
          icon="delete"
          size="small"
          :disabled="!multiple"
          @click="handleDelete"
          >移除</el-button
        >
      </template>
      <template #sort="scope">
        <Input
          v-model="scope.row.sort"
          @input="
            numberFn({
              data: list,
              name: `[${scope.$index}].sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          @blur="sortLoseFcous(scope.$index, scope.row)"
        />
      </template>
      <template #goodsStatus="scope">
        <EnumTag :mapping="appletGoodsStatusOptionsMapping" name="goodsStatus" :scope="scope" />
        <div
          v-show="scope.row && scope.row.operateRemark"
          class="link"
          @click="onViewReason(scope.row.operateRemark)"
        >
          查看原因
        </div>
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
      </template>

      <template #operation="scope">
        <el-button
          v-hasPermi="['applets:goods:edit']"
          plain
          size="small"
          type="primary"
          icon="edit"
          @click="handleUpdate(scope.row)"
          >修改商品</el-button
        >
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, onActivated } from 'vue'
import { columns } from './constants'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import {
  listMallGoods,
  appletGoodsStatusOptionsMapping,
  updateMallGoodsSort,
  connectMallGoods,
  disConnectMallGoods,
  deleteMallGoods
} from '@/apis/applets/goods'
import { getLabelList } from '@/apis/applets/label'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import { getFirstList, getChildrenList } from '@/apis/applets/category'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'AppletsGoods'
})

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
let selectTableRow = ref([])
const multiple = computed(() => !!selectTableRow.value.length)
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
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}
const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '驳回原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}

const sortLoseFcous = (index, row) => {
  const data = {
    miniMallGoodsId: row.miniMallGoodsId,
    sort: row.sort
  }
  updateMallGoodsSort(data).then((response) => {
    if (response.resCode !== '200') return
    ElMessage.success('修改成功')
    onRefresh()
  })
}

/** 新增按钮操作 */
const handleAdd = () => {
  router.push({ path: '/applets/mallGoods' })
}
/** 修改按钮操作 */
const handleUpdate = (row) => {
  router.push({ path: '/applets/goodsDetail', query: { miniMallGoodsId: row.miniMallGoodsId } })
}
/** 批量上架商品按钮操作 */
const handleBatchConnect = () => {
  const goodsIds = selectTableRow.value.map((item) => item.miniMallGoodsId)
  ElMessageBox.confirm('是否确认批量上架商品?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    connectMallGoods(goodsIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('上架成功')
      }
    })
  })
}

/** 批量下架商品按钮操作 */
const handleDisBatchConnect = () => {
  ElMessageBox.$prompt('', '商品下架原因', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入商品下架原因',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      miniMallGoodsIdList: selectTableRow.value.map((item) => item.miniMallGoodsId),
      operateRemark: value
    }
    disConnectMallGoods(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('下架成功')
      }
    })
  })
}
/** 删除按钮操作 */
const handleDelete = () => {
  const goodsIds = selectTableRow.value.map((item) => item.miniMallGoodsId)
  ElMessageBox.confirm('是否确认批量删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteMallGoods(goodsIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}
const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  listMallGoods(Object.assign({}, queryParams, pagination)).then((response) => {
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
  getFirstList().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'miniOneCid')
    baseColumns[_index].options = response.data.map((item) => ({
      label: item.name,
      value: item.miniCid
    }))
  })
}

const getSecondListData = (value) => {
  const _index = baseColumns.findIndex((item) => item.name === 'miniTwoCid')
  if (!value) {
    baseColumns[_index].options = []
    baseColumns[_index].value = undefined
    return
  }
  getChildrenList(value).then((response) => {
    baseColumns[_index].options = [{ label: '全部', value: '' }].concat(
      response.data.map((item) => ({
        label: item.name,
        value: item.miniCid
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
})

onActivated(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.ell {
  width: 170px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
.info {
  font-size: 16px;
  line-height: 28px;
  white-space: pre-line;
}
</style>
