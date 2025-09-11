<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">生成核销卡</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="生成数量" prop="generateNum">
        <Input v-model="form.generateNum" placeholder="请输入生成数量" />
      </el-form-item>
      <el-form-item label="卡券面值" prop="cardPrice">
        <Input
          v-model="form.cardPrice"
          placeholder="请输入卡券面值"
          @input="
            numberFn({
              data: form,
              name: `cardPrice`
            })
          "
        />
      </el-form-item>
      <el-form-item label="卡券售价" prop="cardSalesPrice">
        <Input
          placeholder="请输入卡券售价"
          v-model="form.cardSalesPrice"
          @input="
            numberFn({
              data: form,
              name: `cardSalesPrice`
            })
          "
        />
      </el-form-item>
      <el-form-item label="卡券成本价" prop="cardCostPrice">
        <Input
          placeholder="请输入卡券成本价"
          v-model="form.cardCostPrice"
          @input="
            numberFn({
              data: form,
              name: `cardCostPrice`
            })
          "
        />
      </el-form-item>
      <el-form-item label="有效日期" prop="limitTime">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :default-time="getDefaultTime()"
          style="width: 100%"
          placeholder="请选择有效期"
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
import { getDefaultTime } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateEmpty } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  generateNum: [{ required: true, message: '生成数量不能为空', trigger: 'blur' }],
  cardPrice: [
    { required: true, message: '卡券面值不能为空', validator: validateEmpty, trigger: 'blur' }
  ],
  cardSalesPrice: [
    { required: true, message: '卡券售价不能为空', validator: validateEmpty, trigger: 'blur' }
  ],
  cardCostPrice: [
    { required: true, message: '卡券成本价不能为空', validator: validateEmpty, trigger: 'blur' }
  ],
  limitTime: [{ required: true, message: '有效日期不能为空', trigger: 'blur' }]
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
      props.submitApi(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('生成核销卡成功')
          emit('close')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
