<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      :showRow="1"
      :hasSearch="false"
      ref="tableRef"
      searchPaddingLeft="24px"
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
          v-hasPermi="['goods:mallGoods:editPrice']"
          type="primary"
          icon="edit"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleEditPrice"
          >批量修改售价
        </el-button>
        <el-button
          v-hasPermi="['goods:mallGoods:connect']"
          type="success"
          icon="top"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleBatchConnect"
          >批量上架</el-button
        >
        <el-button
          v-hasPermi="['goods:mallGoods:disConnect']"
          type="warning"
          icon="bottom"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleDisBatchConnect"
          >批量下架</el-button
        >
        <el-button
          v-hasPermi="['goods:mallGoods:replaceGoods']"
          type="danger"
          icon="refresh"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleReplaceGoods"
          >商品替换</el-button
        >
      </template>
      <template #projectNoStr="scope">
        <span
          v-if="scope.row.projectNoStr"
          class="link"
          @click="handleProjectNo(scope.row.projectNoStr)"
        >
          {{ scope.row.projectNoStr }}
        </span>
        <span v-else>-</span>
      </template>
      <template #mallType="scope">
        <EnumTag :mapping="mallTypeOptionsMapping" name="mallType" :scope="scope" />
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
        <div
          v-if="scope.row && scope.row.applyRemark && scope.row.mallGoodsStatus === 0"
          class="link"
          @click="onViewReason(scope.row.applyRemark)"
        >
          查看原因
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="priceFormDialogVisible">
      <priceChangeFormDialog
        v-model="priceFormDialogVisible"
        :data="priceFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="replaceGoodsFormDialogVisible">
      <replaceGoodsFormDialog
        v-model="replaceGoodsFormDialogVisible"
        :data="replaceGoodsFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './mallGoodsConstants'
import { mallGoodsStatusOptionsMapping, mallTypeOptionsMapping } from '@/apis/gift/coupon'
import { listMallGoods, batchConnectMall, disBatchConnectMall, getGoods } from '@/apis/goods/goods'
import { listMergeGoodsMall, queryGoodsGroupInfo } from '@/apis/goods/goodsParcel'
import priceChangeFormDialog from '@views/goods/goods/priceChangeFormDialog.vue'
import replaceGoodsFormDialog from '@views/goods/goods/replaceGoodsFormDialog.vue'
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps(['operateDataStatus', 'goodsId', 'goodsType'])

const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})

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

const handleProjectNo = (val) => {
  ElMessageBox.alert(val, '项目编号', {
    confirmButtonText: '确定',
    customClass: 'message-alert'
  })
}
const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '下架原因', {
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

// 商品替换操作按钮
const replaceGoodsFormDialogVisible = ref(false)
const replaceGoodsFormDialogData = ref()
const handleReplaceGoods = () => {
  const ids = selectTableRow.value.map((item) => item.mallGoodsId)
  let func
  if (props.goodsType === 2) {
    func = queryGoodsGroupInfo
  } else {
    func = getGoods
  }
  func(props.goodsId).then((response) => {
    if (response.resCode == '200') {
      replaceGoodsFormDialogVisible.value = true

      const _data = response.data || {}
      replaceGoodsFormDialogData.value = {
        ..._data,
        beforeGoodsNo: _data.goodsNo,
        beforeGoodsName: _data.goodsName,
        beforeGoodsInPrice:
          props.goodsType === 2
            ? _data.goodsGroupOneSupPrice
            : _data.oneSendType === 1
              ? _data.spuOneSupPrice
              : _data.spuMtSupPrice,
        beforeSupplierName: _data.supName,
        mallGoodsIdList: ids,
        goodsType: props.goodsType,
        deliveryContent: ''
      }
    }
  })
}
const handleBatchConnect = () => {
  ElMessageBox.confirm('是否确认批量上架商品?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchConnectMall({
      mallGoodsIdList: selectTableRow.value.map((item) => item.mallGoodsId)
    }).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('上架成功')
        onRefresh()
      }
    })
  })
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
    disBatchConnectMall(data).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        ElMessage.success('下架成功')
        onRefresh()
      }
    })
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

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = {
    goodsId: props.goodsId
  }
  let func = listMallGoods
  if (props.goodsType === 2) {
    func = listMergeGoodsMall
  }
  func(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onBeforeMount(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.name {
  margin-left: 30px;
}
</style>
