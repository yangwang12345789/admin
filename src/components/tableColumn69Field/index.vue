<template>
  <el-table-column
    prop="sameGoodsStatus"
    label="同产品检索"
    align="center"
    width="120"
    v-if="showSameGoodsStatus"
  >
    <template #default="scope">
      <div v-if="[1, 2].includes(scope.row.sameGoodsStatus)">
        <div
          :class="scope.row.sameGoodsStatus === 1 ? 'red' : 'blue'"
          link
          type="primary"
          @click="show69Dialog(scope.row)"
        >
          {{ scope.row.sameGoodsStatus === 1 ? '有低价同产品' : '有其他同产品' }}
        </div>
      </div>
      <span v-else>-</span>
    </template>
  </el-table-column>
  <!-- 69码相同商品的表格弹窗 -->
  <el-dialog
    :align-center="true"
    :title="title69"
    v-model="visible69"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    custom-class="box-69-dialog"
  >
    <el-table
      v-loading="loading"
      :data="goodsList69"
      :row-class-name="tableRowClassName"
      :border="true"
    >
      <el-table-column
        label="69码"
        prop="skuBarcode"
        width="120"
        :show-overflow-tooltip="true"
        align="center"
      >
        <template #default="scope">
          <div class="link" v-if="scope.row.skuBarcode" @click="onViewDetail(scope.row)">
            {{ scope.row.skuBarcode || '-' }}
          </div>
          <span v-else>-</span>
        </template>
      </el-table-column>
      <el-table-column label="商品编码" prop="goodsNo" width="120" align="center" />
      <el-table-column prop="goodsName" label="商品名称" align="center" width="250" />
      <el-table-column prop="groupCostPrice" label="一件集采成本价" width="90" align="center" />
      <el-table-column prop="oneCostPrice" label="一件代发成本价" width="90" align="center" />
      <el-table-column prop="goodsStatus" label="商品状态" width="90" align="center">
        <template #default="scope">
          <div>
            <el-tag v-if="scope.row.goodsStatus == 2" type="success">审核通过</el-tag>
            <el-tag v-else-if="scope.row.goodsStatus == 1" type="danger">审核未通过</el-tag>
            <el-tag v-else-if="scope.row.goodsStatus == 3" type="info">已下架</el-tag>
            <el-tag v-else-if="scope.row.goodsStatus == 0" type="warning">待审核</el-tag>
            <span v-else>-</span>
          </div>
        </template>
      </el-table-column>
      <!-- goodsStatus    0-待审核 2-审核通过 -->
      <el-table-column prop="supName" label="供应商名称" align="center">
        <template #default="scope">
          <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
        </template>
      </el-table-column>
    </el-table>
    <Pagination
      v-show="total > 0"
      :total="total"
      @size-change="
        (val) => {
          queryParams.pageSize = val
          getList()
        }
      "
      @page-change="
        (val) => {
          queryParams.pageNum = val
          getList()
        }
      "
      :pagination="queryParams"
    />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="visible69 = false">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
  <!-- 添加或修改库存对话框 -->
  <el-dialog
    :align-center="true"
    title="查看商品条码"
    v-model="open69"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
  >
    <el-row>
      <el-col :span="24">
        <el-table
          :data="goodsSkusList"
          stripe
          tooltip-effect="dark"
          style="width: 100%; margin: 1% 0"
          :border="true"
        >
          <el-table-column
            label="商品条码"
            prop="skuBarcode"
            width="200"
            :show-overflow-tooltip="true"
          />
          <el-table-column label="规格" prop="cateVals" />
        </el-table>
      </el-col>
    </el-row>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="open69 = false">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { queryByGoodsIdAndPriceType, getStock } from '@/apis/goods/goods'
import { ref } from 'vue'
const props = defineProps({
  goodsName: {
    type: String,
    default: 'goodsName'
  },
  priceSelectType: {
    type: Number,
    default: 1
  },
  showSameGoodsStatus: {
    type: Boolean,
    default: true
  }
})
const loading = ref(false)
const visible69 = ref(false)
const title69 = ref('')
const total = ref(0)
const queryParams = ref({
  pageNum: 1,
  pageSize: 10,
  priceSelectType: props.priceSelectType,
  goodsId: undefined
})
const goodsList69 = ref([])
const open69 = ref(false)
const goodsSkusList = ref([])

const onViewDetail = (row) => {
  getStock(row.goodsId).then((response) => {
    if (response.resCode !== '200') return
    goodsSkusList.value = response.data?.goodsSkusList || []
    open69.value = true
  })
}
const getList = () => {
  loading.value = true
  queryByGoodsIdAndPriceType(queryParams.value).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      goodsList69.value = response.data.list || []
      total.value = response.data.totalCount
    }
  })
}
const show69Dialog = (row) => {
  queryParams.value.goodsId = row.goodsId
  visible69.value = true
  title69.value = `${row.goodsNo} ${row[props.goodsName]} 同产品`
  getList()
}
const tableRowClassName = ({ row, rowIndex }) => {
  if (row.priceLowerStatus === 1 && rowIndex === 0) {
    return 'warning-row'
  }
  return ''
}

defineExpose({
  onViewDetail: (row) => {
    onViewDetail(row)
  }
})
</script>

<style lang="scss">
.common-goods {
  margin-right: 16px;
}
.red {
  color: #ff4949;
  cursor: pointer;
}
.el-table .warning-row {
  color: #13ce66;
}

.box-69-dialog {
  .el-dialog__body {
    max-height: 680px;
  }
}
</style>
