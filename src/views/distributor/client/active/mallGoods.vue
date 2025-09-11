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
      rowKey="mallGoodsId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['client:mallGoods:addGoods']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >新增商品</el-button
        >

        <el-button
          v-hasPermi="['client:mallGoods:connect']"
          type="success"
          icon="top"
          size="small"
          :disabled="!multiple"
          @click="handleBatchConnect"
          >批量上架</el-button
        >

        <el-button
          v-hasPermi="['client:mallGoods:disConnect']"
          type="warning"
          icon="bottom"
          size="small"
          :disabled="!multiple"
          @click="handleDisBatchConnect"
          >批量下架</el-button
        >
        <el-button
          v-hasPermi="['client:mallGoods:editPrice']"
          type="primary"
          icon="edit"
          size="small"
          :disabled="!multiple"
          @click="handleEditPrice"
          >批量修改售价
        </el-button>

        <el-button
          v-hasPermi="['client:mallGoods:delBatch']"
          type="danger"
          icon="delete"
          size="small"
          :disabled="!multiple"
          @click="handleDelete"
          >移除</el-button
        >
      </template>
      <template #goodsNo="scope">
        <span v-if="scope.row.distChannelMallGoodsAuditNum > 0" class="tag danger">审</span>
        <span>{{ scope.row.goodsNo }}</span>
      </template>

      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>

      <template #goodsStatus="scope">
        <EnumTag :mapping="goodsStatusOptionsMapping" name="goodsStatus" :scope="scope" />
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
      </template>

      <template #goodsLink="scope">
        <LinkCopy v-if="scope.row && scope.row.goodsLink" :link="scope.row.goodsLink" />
        <span v-else>-</span>
      </template>
      <template #sort="scope">
        <Input
          v-model="scope.row.sort"
          @input="
            numberFn({
              data: list,
              name: `[${scope.index}].sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          @blur="sortLoseFcous(scope.index, scope.row)"
        />
      </template>
      <template #operation="scope">
        <el-button
          v-hasPermi="['client:mallGoods:viewGoods']"
          link
          size="small"
          type="primary"
          icon="edit"
          @click="handleUpdate(scope.row, 'view')"
          >查看商品</el-button
        >
        <el-button
          v-hasPermi="['client:mallGoods:editGoods']"
          link
          size="small"
          type="primary"
          icon="edit"
          @click="handleUpdate(scope.row, 'edit')"
          >修改商品</el-button
        >
        <ViewLogButton
          :data="{
            ...scope.row,
            title: scope.row.goodsName
          }"
          :params="{
            mallGoodsId: scope.row.mallGoodsId
          }"
          :fetchApi="queryMallGoodsLogList"
        />
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>

  <template v-if="priceFormDialogVisible">
    <priceFormDialog
      v-model="priceFormDialogVisible"
      :data="priceFormDialogData"
      :submitApi="batchUpdateMallGoodsPrice"
      @onRefresh="onRefresh"
    />
  </template>
  <template v-if="mallGoodsDialogVisible">
    <MallGoodsDialog
      v-model="mallGoodsDialogVisible"
      :data="mallGoodsDialogData"
      @onRefresh="onRefresh"
    />
  </template>
  <template v-if="detailDrawerVisible">
    <detailDrawer
      v-model="detailDrawerVisible"
      :data="detailDrawerData"
      @onRefresh="onRefresh"
      :fetchApi="queryMallGoodsInfo"
      :editApi="updateMallGoods"
    />
  </template>
</template>
<script setup>
import detailDrawer from '@views/distributor/client/active/detailDrawer.vue'
import { ref, reactive, computed, onMounted } from 'vue'
import LinkCopy from '@/components/LinkCopy/index.vue'
import priceFormDialog from '@views/gift/coupon/priceFormDialog.vue'
import MallGoodsDialog from '@views/distributor/client/active/mallGoodsDialog.vue'
import { columns } from '@views/distributor/client/active/mallGoodsConstants'
import { onCommonExport, capitalizeFirstLetter } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import {
  listMallGoods,
  updateMallGoods,
  queryMallGoodsInfo,
  connectMallGoods,
  disConnectMallGoods,
  deleteMallGoods,
  updateMallGoodsSort,
  batchUpdateMallGoodsPrice,
  queryMallGoodsLogList
} from '@/apis/distributor/distributor'
import {
  goodsStatusOptionsMapping,
  mallGoodsStatusOptionsMapping
} from '@/apis/distributor/distributor'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
defineOptions({
  name: 'MallCouponGoods'
})
const router = useRouter()
const props = defineProps({
  mallId: {
    type: Number
  },
  mallName: {
    type: String
  }
})
const emit = defineEmits(['close'])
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
const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '驳回原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}
const priceFormDialogVisible = ref(false)
const priceFormDialogData = ref()
const handleEditPrice = () => {
  priceFormDialogData.value = {
    ids: selectTableRow.value.map((item) => item.mallGoodsId)
  }
  priceFormDialogVisible.value = true
}
const sortLoseFcous = (index, row) => {
  const data = {
    mallGoodsId: row.mallGoodsId,
    sort: row.sort
  }
  updateMallGoodsSort(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      getList()
    }
  })
}

/** 新增按钮操作 */
const mallGoodsDialogVisible = ref(false)
const mallGoodsDialogData = ref()
const handleAdd = () => {
  mallGoodsDialogData.value = {
    mallId: props.mallId
  }
  mallGoodsDialogVisible.value = true
}

const handleBatchConnect = () => {
  const mallGoodsIdList = selectTableRow.value.map((item) => item.mallGoodsId)
  ElMessageBox.confirm('是否确认批量上架商品?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    connectMallGoods({ mallGoodsIdList }).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('上架成功')
        getList()
      }
    })
  })
}
/** 修改按钮操作 */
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
  ElMessageBox.confirm('是否确认批量移除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteMallGoods({ mallGoodsIdList }).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('移除成功')
        getList()
      }
    })
  })
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.mallId = props.mallId
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: 'admin/distributorMall/mallGoods/mallGoodsExport',
    confirmTitle: '是否确认导出分销商关联商品数据?',
    downloadTitle: '分销商商品列表'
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
  queryParams.mallId = props.mallId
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

onMounted(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.name {
  margin-left: 30px;
}
</style>
