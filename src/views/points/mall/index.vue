<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="2"
      :hasExpand="true"
      ref="tableRef"
      searchPaddingLeft="24px"
      rowKey="mallGoodsId"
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
          size="small"
          v-hasPermi="['points:mall:addBatch']"
          type="primary"
          icon="plus"
          @click="handleAddSingleGoods()"
          >新增商品</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['points:mall:connect']"
          type="success"
          icon="top"
          :disabled="!multiple"
          @click="handleBatchConnect"
          >批量上架</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['points:mall:disConnect']"
          type="warning"
          icon="bottom"
          :disabled="!multiple"
          @click="handleDisBatchConnect"
          >批量下架</el-button
        >
        <el-button
          v-hasPermi="['points:mall:editPrice']"
          type="primary"
          icon="edit"
          size="small"
          :disabled="!multiple"
          @click="handleEditPrice"
          >批量修改售价
        </el-button>
        <el-button
          size="small"
          v-hasPermi="['points:mall:delBatch']"
          type="danger"
          icon="delete"
          :disabled="!multiple"
          @click="handleDelete"
          >移除</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['points:mall:export']"
          type="success"
          icon="download"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>

      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>
      <template #goodsStatus="scope">
        <EnumTag :mapping="goodsStatusOptions2Mapping" name="goodsStatus" :scope="scope" />
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
      </template>
      <template #spuUseType="scope">
        <EnumTag :mapping="spuUseTypeOptionsMapping" name="spuUseType" :scope="scope" />
      </template>
      <template #goodsCreateTime="scope">
        <div v-show="scope.row?.goodsCreateTime">{{ scope.row?.goodsCreateTime }}</div>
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
        <el-button
          v-hasPermi="['points:mall:view']"
          link
          size="small"
          type="primary"
          icon="view"
          @click="handleUpdate(scope.row, 'view')"
          >查看商品</el-button
        >
      </template>
    </TableWithSearchForm>
    <template v-if="selectGoodsDialogVisible">
      <selectGoodsTypeDialog
        v-model="selectGoodsDialogVisible"
        @onRefresh="onRefresh"
        :submitApi="externalMallBatchSaveGoods"
        :data="{
          mallId: 3
        }"
      />
    </template>
    <template v-if="perfectGoodsFormDialogVisible">
      <perfectGoodsFormDialog
        :submitApi="perfectGoods"
        v-model="perfectGoodsFormDialogVisible"
        :data="perfectGoodsFormDialogData"
        :hasCountry="false"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="priceFormDialogVisible">
      <priceFormDialog
        v-model="priceFormDialogVisible"
        :data="priceFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="detailDrawerVisible">
      <detailDrawer v-model="detailDrawerVisible" :data="detailDrawerData" @onRefresh="getList" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, computed, onActivated, onBeforeMount } from 'vue'
import selectGoodsTypeDialog from '@views/components/selectGoodsTypeDialog.vue'
import perfectGoodsFormDialog from '@views/components/perfectGoodsFormDialog.vue'
import { columns } from './constants'
import { onCommonExport, capitalizeFirstLetter } from '@/utils'
import priceFormDialog from '@views/gift/coupon/priceFormDialog.vue'
import detailDrawer from '@views/gift/coupon/goodsDetailDrawer.vue'
import {
  externalMallBatchSaveGoods,
  listMallGoods,
  connectMallGoods,
  disConnectMallGoods,
  deleteMallGoods,
  updateMallGoodsSort
} from '@/apis/points/mall'
import {
  mallGoodsStatusOptionsMapping,
  spuUseTypeOptionsMapping,
  goodsTypeOptionsMapping
} from '@/apis/gift/coupon'
import { goodsStatusOptions2Mapping } from '@/apis/goods/goods'
import { getFirstList } from '@/apis/common'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'PointsMall'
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
const cancleRef = ref({})
const selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const multiple = computed(() => !!selectTableRow.value.length)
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
const sortLoseFcous = (index, row) => {
  const data = {
    mallGoodsId: row.mallGoodsId,
    sort: row.sort
  }
  updateMallGoodsSort(data).then((response) => {
    ElMessage.success('修改成功')
    getList()
  })
}
const perfectGoodsFormDialogVisible = ref()
const perfectGoodsFormDialogData = ref()
const handleImproveInfo = (row) => {
  perfectGoodsFormDialogData.value = { goodsId: row.goodsId }
  perfectGoodsFormDialogVisible.value = true
}
const selectGoodsDialogVisible = ref(false)
const handleAddSingleGoods = () => {
  selectGoodsDialogVisible.value = true
}
const priceFormDialogVisible = ref(false)
const priceFormDialogData = ref()
const handleEditPrice = () => {
  priceFormDialogData.value = {
    ids: selectTableRow.value.map((item) => item.mallGoodsId)
  }
  priceFormDialogVisible.value = true
}
const handleBatchConnect = () => {
  const mallGoodsIdList = selectTableRow.value.map((item) => item.mallGoodsId)
  ElMessageBox.confirm('是否确认批量上架商品?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    connectMallGoods(mallGoodsIdList).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('上架成功')
        getList()
      }
    })
  })
}
const detailDrawerVisible = ref(false)
const detailDrawerData = ref()
const handleUpdate = (row, type) => {
  detailDrawerData.value = {
    ...row,
    type
  }
  detailDrawerVisible.value = true
}

/** 批量下架商品按钮操作 */
const handleDisBatchConnect = () => {
  ElMessageBox.prompt('', '商品下架原因', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入商品下架原因',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      mallGoodsIdList: selectTableRow.value.map((item) => item.mallGoodsId),
      operateRemark: value
    }
    disConnectMallGoods(data).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('下架成功')
        getList()
      }
    })
  })
}
/** 删除按钮操作 */
const handleDelete = () => {
  const mallGoodsIdList = selectTableRow.value.map((item) => item.mallGoodsId)
  ElMessageBox.confirm('是否确认批量删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteMallGoods(mallGoodsIdList).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('删除成功')
        getList()
      }
    })
  })
}
const exportLoading=ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.mallId = route.query.mallId
  exportLoading.value=true
  onCommonExport({
    onSuccess:()=>{
      exportLoading.value=false
    },
    queryParams,
    url: '/admin/externalMall/mallGoods/externalMallGoodsExport',
    confirmTitle: '是否确认导出商城关联商品数据?',
    downloadTitle: '商城商品列表'
  })
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}
const goBack = () => {
  router.go(-1)
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.mallId = route.query.mallId
  listMallGoods(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
onBeforeMount(() => {
  getFirstListData()
})

onActivated(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.name {
  margin-left: 30px;
}
</style>
