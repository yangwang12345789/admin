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
        <el-button type="primary" icon="plus" size="small" @click="handleAdd()">新增商品</el-button>

        <el-button
          type="danger"
          icon="delete"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleDelete"
          >移除</el-button
        >
      </template>

      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>
      <template #goodsStatus="scope">
        <EnumTag :mapping="goodsStatusOptions2Mapping" name="goodsStatus" :scope="scope" />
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

      <template #homeShowStatus="scope">
        <div @click="handleHomeStatusChange(scope.row)">
          <el-switch :model-value="scope.row.homeShowStatus" :active-value="1" :inactive-value="0">
          </el-switch>
        </div>
        <EnumTag
          :mapping="activeStatusOptionsMapping"
          name="homeShowStatus"
          :scope="scope"
          :isSpan="true"
        />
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

      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            link
            type="primary"
            icon="edit"
            @click="handleHandpickLabel(scope.row)"
            >配置精选</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>

    <template v-if="selectGoodsLibraryDialogVisible">
      <selectGoodsLibraryDialog
        :mallActiveId="mallActiveId"
        :fetchApi="activeFromGoodsList"
        v-model="selectGoodsLibraryDialogVisible"
        @onSuccess="onSelectGoods"
      />
    </template>
    <template v-if="labelDialogVisible">
      <activeLabelDialog
        :data="labelDialogData"
        v-model="labelDialogVisible"
        @onSuccess="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, nextTick } from 'vue'
import { columns } from './activeGoodsConstants'
import { capitalizeFirstLetter } from '@/utils'
import { goodsStatusOptions2Mapping } from '@/apis/goods/goods'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import {
  activeGoodsList,
  activeBatchConnect,
  activeFromGoodsList,
  updateActiveGoodsSort,
  getActiveGoodsInfo,
  activeDisBatchConnect,
  activeStatusOptionsMapping,
  updateMallHomeActiveStatus
} from '@/apis/coffeemini/active'
import { getFirstList, getChildrenList } from '@/apis/coffeemini/category'
import useCommonMixins from '@/hooks/useCommonMixins'
import selectGoodsLibraryDialog from '@views/coffeemini/active/selectGoodsLibraryDialog.vue'
import activeLabelDialog from '@views/coffeemini/active/activeLabelDialog.vue'
const { numberFn } = useCommonMixins()
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'

defineOptions({
  name: 'CoffeeminiActiveGoods'
})
const emit = defineEmits(['onRefreshPreview'])
const props = defineProps({
  mallActiveId: {
    type: Number
  },
  name: {
    type: String
  }
})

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
  updateActiveGoodsSort(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
    }
  })
}

const handleHomeStatusChange = (row) => {
  const v = row.homeShowStatus === 1 ? 0 : 1

  if (!row.mallActiveGoodsId) return

  let data = {
    mallActiveGoodsId: row.mallActiveGoodsId,
    homeShowStatus: v
  }
  updateMallHomeActiveStatus(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
      emit('onRefreshPreview')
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
    mallActiveGoodsIdList: selectTableRow.value.map((item) => item.mallActiveGoodsId)
  }
  ElMessageBox.confirm('是否确认批量删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    activeDisBatchConnect(data).then((response) => {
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
const labelDialogVisible = ref(false)
const labelDialogData = ref()
const handleHandpickLabel = (row) => {
  getActiveGoodsInfo(row.mallActiveGoodsId).then((response) => {
    if (response.resCode === '200') {
      labelDialogData.value = {
        ...response.data,
        mallActiveGoodsId: row.mallActiveGoodsId
      }
      labelDialogVisible.value = true
    }
  })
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
    mallActiveId: props.mallActiveId,
    mallGoodsIdList: ids
  }
  activeBatchConnect(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('新增成功')
      onRefresh()
    }
  })
}

const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  queryParams.mallActiveId = props.mallActiveId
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
        ['goodsStock', 'mallGoodsPrice', 'grossMargin', 'oneCostPrice'].includes(item.name) &&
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
    const _index = baseColumns.findIndex((item) => item.name === 'cidOne')
    baseColumns[_index].options = response.data.map((item) => ({
      label: item.name,
      value: item.miniCid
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
  getChildrenList(value).then((response) => {
    baseColumns[_index].options = [{ label: '全部', value: '' }].concat(
      response.data.map((item) => ({
        label: item.name,
        value: item.miniCid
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
  getList()
  getFirstListData()
})
</script>
