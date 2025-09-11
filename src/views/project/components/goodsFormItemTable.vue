<template>
  <el-table
    :scrollbar-always-on="true"
    :data="form[dataKey]"
    :border="true"
    class="project_goods_list_wrap"
  >
    <el-table-column label="方案名称" align="center" width="200">
      <template #default="scope">
        <Input v-model="scope.row.needParcelName" :disabled="form.orderSource == 1" />
      </template>
    </el-table-column>
    <el-table-column
      label="需求商品数量"
      align="center"
      width="90"
      v-if="dataKey === 'purchaseOrderGoodsList'"
    >
      <template #default="scope">
        <Input
          v-model="scope.row.needGoodsNum"
          :disabled="form.orderSource == 1"
          @keyup="planGoodsCalcMoneyTotal"
          @input="
            numberFn({
              data: form,
              name: `[dataKey][${scope.$index}].needGoodsNum`,
              isInt: true
            })
          "
        />
      </template>
    </el-table-column>
    <el-table-column v-else prop="needGoodsNum" label="需求商品数量" align="center" width="80" />
    <el-table-column prop="goodsName" label="商品名称" align="center" width="280" />
    <el-table-column prop="goodsNo" label="商品编码" align="center" width="180" />
    <el-table-column
      label="单份数量"
      align="center"
      width="80"
      v-if="dataKey === 'purchaseOrderGoodsList'"
    >
      <template #default="scope">
        <Input
          v-model="scope.row.goodsNum"
          v-if="scope.row.goodsType === 2"
          :disabled="form.orderSource == 1"
          @input="
            numberFn({
              data: form,
              name: `[dataKey][${scope.$index}].goodsNum`,
              isInt: true
            })
          "
          @keyup="planGoodsCalcMoneyTotal"
        />
        <p v-else>{{ scope.row.goodsNum }}</p>
      </template>
    </el-table-column>
    <el-table-column v-else prop="goodsNum" label="单份数量" align="center" width="60" />
    <el-table-column
      label="单价集采结算价(转换前,不含运)"
      align="center"
      v-if="dataKey === 'purchaseOrderGoodsList' && form.orderType == 1"
      width="120"
    >
      <template #default="scope">
        <div>
          <Input
            v-model="scope.row.groupBuyingPrice"
            @keyup="planGoodsCalcMoneyTotal"
            @input="
              numberFn({
                data: form,
                name: `[dataKey][${scope.$index}].groupBuyingPrice`
              })
            "
            :disabled="form.orderSource == 1"
          />
        </div>
      </template>
    </el-table-column>
    <el-table-column
      prop="groupBuyingPrice"
      label="单价集采结算价(转换前,不含运)"
      align="center"
      v-else-if="form.orderType == 1"
      width="120"
    />

    <el-table-column
      prop="groupCostPrice"
      label="单价集采成本价(转换后)"
      align="center"
      v-if="form.orderType == 1"
      width="120"
    />
    <el-table-column
      prop="goodsInPrice"
      label="单价一件代发结算价(转换前)"
      align="center"
      v-if="form.orderType == 2"
      width="120"
    />
    <el-table-column
      prop="costPrice"
      label="单价一件代发成本价价(转换后)"
      align="center"
      v-if="form.orderType == 2"
      width="120"
    />
    <el-table-column prop="goodsTaxPoint" label="税点" align="center" width="70" />
    <el-table-column label="发货内容" align="center" width="260">
      <template #default="scope">
        <p
          v-if="scope.row.goodsRemark"
          class="ell"
          @click="handleGoodsRemark(scope.row.goodsRemark)"
        >
          {{ scope.row.goodsRemark }}
        </p>
        <span v-else>-</span>
      </template>
    </el-table-column>
    <el-table-column prop="supName" label="供应商" align="center" width="260">
      <template #default="scope">
        <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
      </template>
    </el-table-column>
    <el-table-column
      label="操作"
      align="center"
      width="110"
      fixed="right"
      class-name="small-padding fixed-width"
    >
      <template #default="scope">
        <template v-if="dataKey === 'purchaseOrderGoodsList'">
          <el-button
            size="small"
            link
            type="primary"
            icon="plus"
            @click="handleProjectGoodsAdd(scope.row, scope.$index)"
            v-show="
              !['view', 'dgmAudit', 'finAudit', 'gmoAudit'].includes(type) &&
              form.orderSource == 2 &&
              scope.row.goodsType === 2
            "
            >添加子商品</el-button
          >
          <el-button
            size="small"
            link
            type="danger"
            icon="delete"
            @click="handleProjectGoodsDelete(scope.row, scope.$index)"
            v-show="
              !['view', 'dgmAudit', 'finAudit', 'gmoAudit'].includes(type) && form.orderSource == 2
            "
            >删除</el-button
          >
        </template>
        <template v-else>
          <el-button
            size="small"
            link
            icon="delete"
            type="danger"
            @click="handleProjectGoodsDelete(scope.row, scope.$index)"
            v-if="['order'].includes(type) && form.prepayGoodsList.length > 1"
            >删除</el-button
          >
        </template>
      </template>
    </el-table-column>
    <template v-if="dataKey === 'purchaseOrderGoodsList'" #append>
      <div style="padding: 10px">
        <el-button
          type="primary"
          size="small"
          icon="plus"
          @click="addProjectGoodsSingle"
          v-show="
            !['view', 'dgmAudit', 'finAudit', 'gmoAudit'].includes(type) && form.orderSource == 2
          "
          >添加单品</el-button
        >
        <el-button
          type="primary"
          size="small"
          icon="plus"
          @click="addProjectGoodsParcel"
          v-show="
            !['view', 'dgmAudit', 'finAudit', 'gmoAudit'].includes(type) && form.orderSource == 2
          "
          >添加组合品</el-button
        >
      </div>
    </template>
  </el-table>
</template>
<script setup>
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { ElMessageBox } from 'element-plus'

const props = defineProps(['form', 'type', 'dataKey'])
const emit = defineEmits([
  'planGoodsCalcMoneyTotal',
  'addProjectGoodsSingle',
  'addProjectGoodsParcel',
  'handleProjectGoodsAdd',
  'handleProjectGoodsDelete'
])

const planGoodsCalcMoneyTotal = () => {
  emit('planGoodsCalcMoneyTotal')
}

const addProjectGoodsSingle = () => {
  emit('addProjectGoodsSingle')
}
const addProjectGoodsParcel = () => {
  emit('addProjectGoodsParcel')
}

// 添加子商品
const handleProjectGoodsAdd = (row, index) => {
  emit('handleProjectGoodsAdd', row, index)
}
const handleProjectGoodsDelete = (row, index) => {
  emit('handleProjectGoodsDelete', row, index)
}
const handleGoodsRemark = (val, title) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, title, {
    confirmButtonText: '关闭',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}
</script>
<style lang="scss" scoped>
.ell {
  width: 260px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
