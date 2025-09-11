<template>
  <div v-for="(item, index) in coffeeCardDTOList" :key="index" class="goods-container">
    <div class="goods-content-box goods_bottom20">
      <div class="goods-content-left">
        <el-row>
          <el-col :lg="12" :xl="8">
            <el-form-item
              :label-width="'120px'"
              class="input-required"
              label="卡券类型"
              :prop="'coffeeCardDTOList.' + index + '.cardType'"
              :rules="[{ required: true, message: '卡券类型不能为空', trigger: 'change' }]"
            >
              <el-select
                v-model="item.cardType"
                placeholder="请选择卡券类型"
                :disabled="disabled"
                clearable
                @change="changeCardType($event, index)"
              >
                <el-option
                  v-for="item in coffeeCardTypeOptions.filter((item) => item.value !== '')"
                  :label="item.label"
                  :value="item.value"
                  :key="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              :label-width="'120px'"
              class="input-required"
              label="卡券面值"
              :prop="'coffeeCardDTOList.' + index + '.cardShowPrice'"
              :rules="[{ required: true, message: '卡券面值不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.cardShowPrice"
                placeholder="请输入卡券面值"
                :disabled="disabled || item.cardType == 0"
                @keyup="onInputCoffeeCardShowPrice(index, item)"
                @input="
                  numberFn({
                    data: coffeeCardDTOList[index],
                    name: `cardShowPrice`,
                    isInt: true
                  })
                "
              >
                <template #append>元</template></Input
              >
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              :label-width="'120px'"
              class="input-required"
              label="卡券售价"
              :prop="'coffeeCardDTOList.' + index + '.cardSalesPrice'"
              :rules="[{ required: true, message: '卡券售价不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.cardSalesPrice"
                :disabled="disabled"
                placeholder="请输入卡券售价"
                @input="
                  numberFn({
                    data: coffeeCardDTOList[index],
                    name: `cardSalesPrice`
                  })
                "
                @keyup="calcProjectGoodsCostMoneyByCoffeePrice"
              >
                <template #append>元</template></Input
              >
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              :label-width="'120px'"
              label="卡券数量"
              :prop="'coffeeCardDTOList.' + index + '.cardNum'"
              :rules="[{ required: true, message: '卡券数量不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.cardNum"
                placeholder="请输入卡券数量"
                :disabled="disabled"
                @input="
                  numberFn({
                    data: coffeeCardDTOList[index],
                    name: `cardNum`,
                    isInt: true
                  })
                "
                @keyup="(v) => onInputCardNum(v)"
              >
                <template #append>张</template></Input
              >
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              :label-width="'120px'"
              class="input-required"
              label="有效日期"
              :prop="'coffeeCardDTOList.' + index + '.limitTime'"
              :rules="[{ required: true, message: '有效日期不能为空', trigger: 'change' }]"
            >
              <el-date-picker
                v-model="item.limitTime"
                :disabled="disabled"
                type="datetime"
                format="YYYY-MM-DD HH:mm:ss"
                value-format="YYYY-MM-DD HH:mm:ss"
                :default-time="getDefaultTime()"
                placeholder="选择有效时间"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item :label-width="'120px'" label="卡券备注">
              <Input
                v-model="item.cardRemark"
                placeholder="请输入卡券备注"
                type="textarea"
                :disabled="disabled"
              />
            </el-form-item>
          </el-col>
          <el-col v-if="[0, 2].includes(item.cardType)" :lg="12" :xl="8">
            <el-form-item
              :prop="'coffeeCardDTOList.' + index + '.goodsNoAndGoodsName'"
              :label-width="'120px'"
              label="选择商品"
              class="input-required"
              :rules="[{ required: true, message: '选择商品', trigger: 'blur' }]"
            >
              <AutoComplete
                v-model="item.goodsNoAndGoodsName"
                placeholder="请输入上海牌商城商品名称"
                :suggestionsApi="searchMallGoodsListByGoodsName"
                valueKey="goodsNo"
                nameKey="goodsName"
                :disabled="disabled"
                :hasNo="true"
                @select="(val) => onSelectGoodsNoAndGoodsName(val, index)"
              />
            </el-form-item>
          </el-col>
          <template v-if="[2].includes(item.cardType)">
            <el-col :lg="12" :xl="8">
              <el-form-item
                :label-width="'120px'"
                label="选择门店"
                class="input-required"
                :prop="'coffeeCardDTOList.' + index + '.storeIdList'"
                :rules="[{ required: true, message: '门店不能为空', trigger: 'change' }]"
              >
                <el-select
                  v-model="item.storeIdList"
                  multiple
                  placeholder="请选择"
                  style="width: 100%"
                >
                  <el-option
                    v-for="item in storeOptions"
                    :key="item.value"
                    :label="item.label"
                    :value="item.value"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </template>
          <el-col :lg="12" :xl="8">
            <el-form-item
              :label-width="'120px'"
              label="单份卡券成本价"
              class="input-required"
              :prop="'coffeeCardDTOList.' + index + '.cardCostPrice'"
              :rules="[{ required: true, message: '单份卡券成本价不能为空', trigger: 'blur' }]"
            >
              <Input v-model="item.cardCostPrice" :disabled="true">
                <template #append>元</template></Input
              >
              <div v-if="item.cardType === 1" class="desc">
                单份卡券成本价 = 卡券面值 * {{ coffeeCardCostRate }}
              </div>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-button type="danger" plain :disabled="disabled" @click="delMiniCard(index)"
        >删除</el-button
      >
    </div>
  </div>
  <el-button
    type="primary"
    size="small"
    class="goods-spec"
    :disabled="disabled"
    @click="addMiniCard"
    >添加卡券数据</el-button
  >
</template>

<script setup>
import set from 'lodash/set'
import { coffeeCardTypeOptions } from '@/apis/coffeemini/card'
import { ref, nextTick } from 'vue'
import { searchMallGoodsListByGoodsName } from '@/apis/project/order'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { getDefaultTime } from '@/utils'

const props = defineProps({
  modelValue: {
    type: Array,
    default: []
  },
  storeOptions: {
    type: Array,
    default: []
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  },
  coffeeCardCostRate: {
    type: Number,
    default: -1
  }
})

const emit = defineEmits([
  'update:modelValue',
  'onInputCoffeeCardShowPrice',
  'calcProjectGoodsCostMoneyByCoffeePrice',
  'onSelectGoodsNoAndGoodsName',
  'changeCardType'
])
const coffeeCardDTOList = ref(props.modelValue || [])

const onSelectGoodsNoAndGoodsName = (val, index) => {
  emit('onSelectGoodsNoAndGoodsName', val, index)
}
const onInputCoffeeCardShowPrice = (index, item) => {
  emit('onInputCoffeeCardShowPrice', index, item)
}
const calcProjectGoodsCostMoneyByCoffeePrice = () => {
  emit('calcProjectGoodsCostMoneyByCoffeePrice')
}

const onInputCardNum = (v) => {
  if (v <= 0) return
  emit('calcProjectGoodsCostMoneyByCoffeePrice')
}
const addMiniCard = () => {
  coffeeCardDTOList.value.push({
    cardSalesPrice: ''
  })
  onUpdateValue()
}
const delMiniCard = (index) => {
  coffeeCardDTOList.value.splice(index, 1)
  onUpdateValue()
  calcProjectGoodsCostMoneyByCoffeePrice()
}
// 卡券数据切换卡券类型
const changeCardType = (v, index) => {
  set(coffeeCardDTOList.value, index, {
    cardType: v
  })

  onUpdateValue()
  emit('changeCardType')
}
const onUpdateValue = () => {
  nextTick(() => {
    emit('update:modelValue', coffeeCardDTOList.value)
  })
}
defineExpose({
  setDefaultValue: (value) => {
    coffeeCardDTOList.value = value
  }
})
</script>
<style lang="scss" scoped>
.goods-content-box {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.goods-content-left {
  width: 90%;
}

.goods_bottom20 {
  width: 100%;
  background: #f5f5f5;
  padding: 15px 0 3px;
  border-radius: 5px;
  box-sizing: border-box;
  .el-col {
    margin-bottom: 18px;
  }
}

.goods-spec {
  padding: 8px 20px;
  font-size: 14px;
}
</style>
