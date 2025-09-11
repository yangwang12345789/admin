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
          v-hasPermi="['goods:package:connect']"
          type="success"
          icon="top"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleBatchConnect"
          >批量上架</el-button
        >
        <el-button
          v-hasPermi="['goods:package:disConnect']"
          type="warning"
          icon="bottom"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleDisBatchConnect"
          >批量下架</el-button
        >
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
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['goods:package:view']"
            link
            size="small"
            type="primary"
            @click="handleUpdate(scope.row, 'view')"
            >查看商品</el-button
          >
          <!-- <el-button
            v-hasPermi="['goods:package:edit']"
            link
            size="small"
            type="primary"
            @click="handleUpdate(scope.row, 'edit')"
            >编辑商品</el-button
          > -->
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="detailDrawerVisible">
      <detailDrawer v-model="detailDrawerVisible" :data="detailDrawerData" @onRefresh="getList" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './goodsPackageConstants'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import { listGoodsPackage, batchConnectMall, disBatchConnectMall } from '@/apis/goods/goods'
import { useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import detailDrawer from '@views/gift/coupon/goodsDetailDrawer.vue'

const router = useRouter()
const props = defineProps(['operateDataStatus', 'goodsId'])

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

const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '下架原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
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
  let queryParams = {}

  if (props.goodsId) {
    queryParams.goodsId = props.goodsId
  }
  listGoodsPackage(Object.assign({}, queryParams, pagination)).then((response) => {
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
