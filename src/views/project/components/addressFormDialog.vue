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
        <span class="title">修改地址</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="收货人" prop="name">
        <Input v-model="form.name" placeholder="请输入收货人名称" />
      </el-form-item>

      <el-form-item label="手机号" prop="mobile">
        <Input v-model="form.mobile" type="number" placeholder="请输入收货人手机号" />
      </el-form-item>

      <el-form-item label="地址" prop="address">
        <Input v-model="form.address" type="textarea" :rows="4" placeholder="请输入收货人地址" />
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
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  name: [{ required: true, message: '收货人名称不能为空', trigger: 'blur' }],
  mobile: [
    { required: true, validator: validatorPhone, message: '收货人手机号不能为空', trigger: 'blur' }
  ],
  address: [{ required: true, message: '收货人地址不能为空', trigger: 'blur' }]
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

          ElMessage.success('提交成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
