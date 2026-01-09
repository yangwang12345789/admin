<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :border="true"
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="id"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['goods:jiKeYun:batchMatching']"
          class="filter-item"
          type="primary"
          icon="help"
          size="small"
          :disabled="selectTableRow.length === 0"
          @click="handleBatchMatching()"
          >批量匹配</el-button
        >
      </template>

      <template #system>
        <el-table-column prop="goodsNo" label="商品编码" align="left" />
        <el-table-column
          prop="goodsName"
          label="商品名称"
          align="left"
          width="200"
          :showOverflowTooltip="true"
        />
        <el-table-column
          prop="skuBarcode"
          label="商品条码"
          align="center"
          width="120"
          :show-overflow-tooltip="true"
        >
        </el-table-column>
        <el-table-column prop="cateVals" label="商品规格" align="center" />
        <el-table-column prop="goodsStatus" label="商品状态" align="center">
          <template #default="scope">
            <EnumTag :mapping="goodsStatusOptions2Mapping" name="goodsStatus" :scope="scope" />

            <div
              v-show="scope.row && scope.row.operateRemark"
              class="link"
              @click="onViewReason(scope.row.operateRemark)"
            >
              查看原因
            </div>
          </template>
        </el-table-column>
        <el-table-column prop="skuBarcodeDelFlag" label="规格状态" align="center">
          <template #default="scope">
            <EnumTag
              :mapping="skuBarcodeDelFlagOptionsMapping"
              name="skuBarcodeDelFlag"
              :scope="scope"
            />
          </template>
        </el-table-column>
        <el-table-column prop="matchStatus" label="匹配状态" align="center">
          <template #default="scope">
            <EnumTag :mapping="matchStatusOptionsMapping" name="matchStatus" :scope="scope" />
          </template>
        </el-table-column>
      </template>

      <template #jiKeYun>
        <el-table-column
          prop="goodsCode"
          label="货品编码"
          align="left"
          :formatter="showEmptyTable"
        />
        <el-table-column
          prop="itemName"
          label="货品名称"
          align="left"
          :formatter="showEmptyTable"
          :showOverflowTooltip="true"
        />
        <el-table-column
          prop="barcode"
          label="货品条码"
          align="center"
          :formatter="showEmptyTable"
        />
        <el-table-column
          prop="skuProperty"
          label="货品规格"
          align="center"
          :formatter="showEmptyTable"
        />
        <el-table-column
          prop="stockUnit"
          label="基础单位"
          align="center"
          :formatter="showEmptyTable"
        />
        <el-table-column
          prop="warehouseName"
          label="默认仓库"
          align="center"
          :formatter="showEmptyTable"
        />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            class="no-margin"
            v-show="scope.row.skuBarcodeDelFlag === 0 && scope.row.matchStatus === 0"
            v-hasPermi="['goods:jiKeYun:matching']"
            link
            size="small"
            type="primary"
            icon="help"
            @click="handleBatchMatching(scope.row)"
            >匹配</el-button
          >
          <el-button
            class="no-margin"
            v-show="scope.row.matchStatus !== 1 || scope.row.skuBarcodeDelFlag !== 0"
            v-hasPermi="['goods:jiKeYun:delete']"
            link
            danger
            size="small"
            icon="delete"
            type="danger"
            @click="onDelete(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import {
  queryJiKeYunMatchingGoodsList,
  batchMatchingGoods,
  deleteJiKeYunGoods
} from '@/apis/goods/jiKeYun'
import {
  matchStatusOptionsMapping,
  skuBarcodeDelFlagOptionsMapping,
  goodsStatusOptions2Mapping
} from '@/apis/goods/goods'
import { showMessage } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { showEmptyTable } = useCommonMixins()
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'JiKeYun'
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
let selectTableRow = ref([])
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

const onDelete = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.goodsName + '"的数据?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteJiKeYunGoods({
      id: row.id
    }).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('删除成功')
        onRefresh()
      }
    })
  })
}
const handleBatchMatching = (row) => {
  ElMessageBox.confirm('确定匹配该商品吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchMatchingGoods({
      idList: row ? [row.id] : selectTableRow.value.map((item) => item.id)
    }).then((response) => {
      if (response.resCode === '200') {
        onRefresh()

        showMessage('匹配', response.data)
      }
    })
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
  const queryParams = getFormParams()
  queryJiKeYunMatchingGoodsList(Object.assign({}, queryParams, pagination), cancleRef).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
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

onActivated(() => {
  getList()
})
</script>

<style scoped lang="scss">
.view-text {
  color: #409eff;
  cursor: pointer;
  display: block;
}
.off-text {
  color: #ff4949;
}
.el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
</style>
