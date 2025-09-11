<template>
  <el-dialog
    :align-center="true"
    title="批量修改售价"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="商品价格" prop="mallGoodsPrice">
        <Input
          v-model="form.mallGoodsPrice"
          placeholder="请输入商品价格"
          @input="
            numberFn({
              data: form,
              name: `mallGoodsPrice`
            })
          "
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
import { mallGoodsUpdatePrice } from '@/apis/gift/coupon'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  mallGoodsPrice: [{ required: true, message: '请输入商品价格', trigger: 'blur' }]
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
      const updateData = {
        mallGoodsIdList: props.data.ids,
        mallGoodsPrice: form.value.mallGoodsPrice
      }
      let func = props.submitApi ? props.submitApi : mallGoodsUpdatePrice
      func(updateData).then((response) => {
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
