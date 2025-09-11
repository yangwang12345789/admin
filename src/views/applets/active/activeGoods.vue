<template>
  <PageWrapLayout>
    <div class="back-icon" @click="goBack">
      <el-icon><ArrowLeft /></el-icon>返回 <span class="name">当前活动：{{ activeName }}</span>
    </div>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      ref="tableRef"
      :hasExpand="true"
      searchPaddingLeft="24px"
      rowKey="mallActiveGoodsId"
      @selection-change="onSelectionChange"
      @onChange="onChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['mall:activeGoods:addBatch']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd()"
          >新增商品</el-button
        >

        <el-button
          v-hasPermi="['mall:activeGoods:delBatch']"
          type="danger"
          icon="delete"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleDelete"
          >移除</el-button
        >
      </template>

      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
        <div
          v-show="scope.row && scope.row.operateRemark"
          class="link"
          @click="onViewReason(scope.row.operateRemark)"
        >
          查看原因
        </div>
      </template>
      <template #miniActiveGoodsId="scope">
        <el-tag v-if="scope.row && scope.row.miniActiveGoodsId === 0" type="danger">未关联</el-tag>
        <el-tag v-else type="success">已关联</el-tag>
      </template>
      <template #goodsCreateTime="scope">
        <div v-show="scope.row.createTime">{{ scope.row.createTime }}</div>
        <div>{{ scope.row.auditSuccessTime || '-' }}</div>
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
    </TableWithSearchForm>
    <template v-if="selectGoodsLibraryDialogVisible">
      <selectGoodsLibraryDialog
        parmasKey="miniActiveId"
        :fetchApi="activeFromGoodsList"
        v-model="selectGoodsLibraryDialogVisible"
        @onSuccess="onSelectGoods"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, onActivated } from 'vue'
import { columns } from './activeGoodsConstants'
import { capitalizeFirstLetter } from '@/utils'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import {
  activeGoodsList,
  activeBatchConnect,
  activeFromGoodsList,
  delMallActiveGoods,
  updateMallActiveGoodsSort
} from '@/apis/applets/active'
import { getLabelList } from '@/apis/applets/label'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import selectGoodsLibraryDialog from '@views/applets/active/selectGoodsLibraryDialog.vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import { getFirstList, getChildrenList } from '@/apis/applets/category'
const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'AppletsActiveGoods'
})

const activeName = computed(() => route.query.name)
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

let pagination = ref({
  pageNum: 1,
  pageSize: 10
})
const searchFormRules = reactive({})
let selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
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
const sortLoseFcous = (index, row) => {
  const data = {
    mallActiveGoodsId: row.mallActiveGoodsId,
    sort: row.sort
  }
  updateMallActiveGoodsSort(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
    }
  })
}
const reset = (isNotNeedFetch) => {
  pagination.value = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}
/** 删除按钮操作 */
const handleDelete = () => {
  let data = {
    mallActiveGoodsIdList: selectTableRow.value.map((item) => item.mallActiveGoodsId),
    mallId: route.query.mallId,
    activeName: route.query.activeName,
    mallGoodsNameList: selectTableRow.value.map((item) => item.mallGoodsName)
  }
  ElMessageBox.confirm('是否确认批量删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delMallActiveGoods(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('删除成功')
        onRefresh()
      }
    })
  })
}
const selectGoodsLibraryDialogVisible = ref(false)
const handleAdd = () => {
  selectGoodsLibraryDialogVisible.value = true
}
const goBack = () => {
  router.go(-1)
  reset()
}
const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '驳回原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}
const onSubmit = () => {
  getList()
}

const onSelectGoods = (ids) => {
  let data = {
    miniActiveId: route.query.miniActiveId,
    miniMallGoodsIdList: ids
  }
  activeBatchConnect(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('新增成功')
      onRefresh()
    }
  })
}
/** 修改按钮操作 */
const handleUpdate = (row, type) => {
  router.push({
    path: '/gift/mallGoodsDetail',
    query: { type: type, mallGoodsId: row.mallGoodsId }
  })
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  queryParams.miniActiveId = route.query.miniActiveId
  activeGoodsList(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
      } else if (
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
