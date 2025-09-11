<template>
  <el-form-item label="选择套餐内容" class="input-required width-all">
    <el-table :data="modelValue" :border="true">
      <el-table-column label="商品名称" align="center" width="260">
        <template #default="scope">
          <span class="link" @click="handledeliveryContent(scope.row.deliveryContent)">
            {{ scope.row.goodsName }}
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="goodsNo" label="商品编码" align="center" width="122" />
      <el-table-column label="规格" align="center" width="103">
        <template #default="scope">
          <template v-if="!disabled">
            <el-select
              :disabled="disabled"
              v-model="scope.row.skuId"
              placeholder="请选择规格"
              size="small"
              @change="emit('handleSubSkuSelect', scope.row.skuId, scope.$index)"
            >
              <el-option
                v-for="dict in scope.row.goodsSkuList"
                :key="dict.skuId"
                :label="dict.cateVals"
                :value="dict.skuId"
              />
            </el-select>
          </template>

          <Input v-else :value="scope.row.cateVals" :disabled="disabled" />
        </template>
      </el-table-column>
      <el-table-column label="规格可选状态" align="center" width="101">
        <template #default="scope">
          <el-select
            :disabled="disabled"
            v-model="scope.row.skuChooseStatus"
            placeholder="请选择规格可选状态"
            size="small"
          >
            <el-option
              v-for="dict in skuChooseStatusOptions.filter((item) => item.value !== '')"
              :key="dict.value"
              :label="dict.label"
              :value="dict.value"
            />
          </el-select>
        </template>
      </el-table-column>
      <el-table-column label="单份数量" align="center" width="68">
        <template #default="scope">
          <el-form-item
            :prop="`childGoodsList[${scope.$index}].skuNum`"
            class="no-margin"
            label-width="0px"
            :rules="[
              {
                required: true,
                validator: validateIs0,
                message: '单份数量不能为0',
                trigger: 'blur'
              }
            ]"
          >
            <Input
              :disabled="disabled"
              v-model="scope.row.skuNum"
              @input="
                numberFn({
                  data: modelValue,
                  name: `${scope.$index}.skuNum`,
                  isInt: true
                })
              "
              @keyup="emit('goodsParcelCalcMoneyTotal')"
            />
          </el-form-item>
        </template>
      </el-table-column>
      <el-table-column prop="spuMtSupPrice" label="集采结算价(转换前)" align="center" width="80" />
      <el-table-column prop="spuMtCostPrice" label="集采成本价(转换后)" align="center" width="80" />
      <el-table-column
        prop="spuOneSupPrice"
        label="一件代发结算价(转换前)"
        align="center"
        width="105"
      />
      <el-table-column
        prop="spuOneCostPrice"
        label="一件代发成本价(转换后)"
        align="center"
        width="105"
      />
      <el-table-column prop="goodsStock" label="库存" align="center" width="70" />
      <el-table-column prop="spuTaxValue" label="税点" align="center" width="60" />
      <el-table-column prop="supName" label="子商品供应商名称" align="center" width="190">
        <template #default="scope">
          <div v-hasPermi="['project:detail:supName']">{{ scope.row.supName }}</div>
        </template>
      </el-table-column>
      <el-table-column
        label="操作"
        align="center"
        width="90"
        fixed="right"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            :disabled="disabled"
            size="small"
            type="danger"
            link
            icon="delete"
            @click="emit('delSubgoods', scope.$index)"
            >删除</el-button
          >
        </template>
      </el-table-column>
      <template #append>
        <div style="padding: 10px">
          <el-button
            :disabled="disabled"
            type="primary"
            size="small"
            icon="plus"
            @click="emit('addSubgoods')"
            >添加子商品</el-button
          >
        </div>
      </template>
    </el-table>
  </el-form-item>
</template>
<script setup>
import useCommonMixins from '@/hooks/useCommonMixins'
import { skuChooseStatusOptions } from '@/apis/goods/goods'
import { ElMessageBox } from 'element-plus'
const { numberFn, validateIs0 } = useCommonMixins()
const emit = defineEmits([
  'goodsParcelCalcMoneyTotal',
  'delSubgoods',
  'addSubgoods',
  'handleSubSkuSelect',
  'update:modelValue'
])
const props = defineProps({
  modelValue: {
    type: Array,
    default: []
  },
  disabled: {
    type: Boolean,
    default: false
  }
})

const handledeliveryContent = (val) => {
  val = val ? val.replace(/\n/g, '<br/>') : '暂无数据'
  ElMessageBox.alert(`<p>${val}</p>`, '发货内容', {
    confirmButtonText: '关闭',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}
</script>
