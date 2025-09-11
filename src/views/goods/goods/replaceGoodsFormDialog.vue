<template>
  <el-dialog
    :align-center="true"
    title="商品替换"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="140px">
      <el-form-item label="原商品编码">
        <Input v-model="form.beforeGoodsNo" placeholder="请输入原商品编码" :disabled="true" />
      </el-form-item>

      <el-form-item label="原商品名称">
        <Input v-model="form.beforeGoodsName" placeholder="请输入原商品名称" :disabled="true" />
      </el-form-item>

      <el-form-item label="原结算价">
        <Input v-model="form.beforeGoodsInPrice" placeholder="请输入原结算价" :disabled="true" />
      </el-form-item>

      <el-form-item
        v-if="data.goodsType !== 2"
        label="原供应商"
        v-hasPermi="['project:detail:supName']"
      >
        <Input v-model="form.beforeSupplierName" placeholder="请输入原供应商" :disabled="true" />
      </el-form-item>

      <el-form-item label="新商品编码" prop="afterGoodsNo" class="input-required">
        <AutoComplete
          v-model="form.afterGoodsNo"
          placeholder="请输入商品编码"
          :suggestionsApi="queryGoodsByGoodsNo"
          valueKey="goodsId"
          nameKey="goodsNo"
          @select="onSelectGoods"
          :isNotEmpty="true"
        />
      </el-form-item>

      <el-form-item label="商品名称">
        <Input v-model="form.afterGoodsName" placeholder="请输入商品名称" :disabled="true" />
      </el-form-item>
      <el-form-item label="新商品售价" class="input-required" prop="mallGoodsPrice">
        <Input
          v-model="form.mallGoodsPrice"
          @input="
            numberFn({
              data: form,
              name: `mallGoodsPrice`
            })
          "
          placeholder="请输入商城商品售价"
        />
      </el-form-item>

      <el-form-item label="供货价" class="input-required" prop="distributorCostPrice">
        <Input v-model="form.distributorCostPrice" placeholder="请输入供货价" />
      </el-form-item>

      <el-form-item
        v-if="data.goodsType !== 2"
        label="供应商"
        v-hasPermi="['project:detail:supName']"
      >
        <Input v-model="form.supName" placeholder="请输入供应商" :disabled="true" />
      </el-form-item>

      <el-form-item label="发货内容">
        <Input
          v-model="form.deliveryContent"
          type="textarea"
          :rows="4"
          placeholder="请输入发货内容"
          :disabled="true"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" :loading="loading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { mallGoodsReplaceGoods, queryGoodsByGoodsNo } from '@/apis/goods/goods'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateEmpty } = useCommonMixins()

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onSelectGoods = (val) => {
  form.value.afterGoodsId = val.goodsId
  form.value.afterGoodsNo = val.goodsNo
  form.value.afterGoodsName = val.goodsName
  form.value.mallGoodsPrice = val.goodsSellPrice
  form.value.goodsType = val.goodsType
  form.value.distributorCostPrice =
    val.goodsType === 2
      ? val.goodsGroupOneCostPrice
      : val.oneSendType === 1
        ? val.spuOneSupPrice
        : val.spuMtSupPrice
  form.value.deliveryContent = val.deliveryContent
  form.value.supName = val.supName
}

const rules = ref({
  mallGoodsPrice: [
    { required: true, message: '请输入新商品售价', validator: validateEmpty, trigger: 'blur' }
  ],
  distributorCostPrice: [
    { required: true, validator: validateEmpty, message: '请输入供货价', trigger: 'blur' }
  ]
})

const formRef = ref()
let form = ref(props.data)
const loading = ref(false)

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      mallGoodsReplaceGoods(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
