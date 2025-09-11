<template>
  <PageWrapLayout>
    <div class="back-icon" @click="goBack">
      <el-icon><ArrowLeft /></el-icon>返回
    </div>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="1"
      :hasExpand="true"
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
      <template #btn>
        <el-button
          v-hasPermi="['applets:mallGoods:add']"
          :disabled="selectTableRow.length === 0"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >批量添加
        </el-button>
      </template>

      <template #spuUseType="scope">
        <EnumTag :mapping="spuUseTypeOptionsMapping" name="spuUseType" :scope="scope" />
      </template>

      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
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
        <span v-else>-</span>
      </template>
    </TableWithSearchForm>
    <template v-if="batchSelectGoodsFormDialogVisible">
      <batchSelectGoodsFormDialog
        :submitApi="batchConnectGoods"
        v-model="batchSelectGoodsFormDialogVisible"
        :ids="selectTableRow.map((item) => item.goodsId)"
      />
    </template>
    <template v-if="perfectGoodsFormDialogVisible">
      <perfectGoodsFormDialog
        :submitApi="perfectGoods"
        v-model="perfectGoodsFormDialogVisible"
        :data="perfectGoodsFormDialogData"
        :hasCountry="true"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './mallGoodsConstants'
import { capitalizeFirstLetter } from '@/utils'
import batchSelectGoodsFormDialog from '@views/components/batchSelectGoodsFormDialog.vue'
import perfectGoodsFormDialog from '@views/components/perfectGoodsFormDialog.vue'
import { spuUseTypeOptionsMapping, goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { getGoodsList, batchConnectGoods, perfectGoods } from '@/apis/applets/goods'
import { getFirstList } from '@/apis/common'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
defineOptions({
  name: 'MallGoods'
})
const router = useRouter()
const route = useRoute()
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
  perfectGoodsFormDialogData.value = { goodsId: row.goodsId }
  perfectGoodsFormDialogVisible.value = true
}
const batchSelectGoodsFormDialogVisible = ref(false)
const handleAdd = () => {
  batchSelectGoodsFormDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}
const goBack = () => {
  router.go(-1)
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.mallId = route.query.mallId
  getGoodsList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
