<template>
  <el-dialog
    :align-center="true"
    title="发送短信"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="短信模板">
        <p style="line-height: 22px; margin-top: 7px">
          您好，您所兑换的goods，因缺货，预计2021年12月12日发出，给您带来的不便，请您谅解。
        </p>
      </el-form-item>

      <el-form-item label="短信内容" prop="smsContent" style="width: 90%">
        <Input v-model="form.smsContent" type="textarea" :rows="4" placeholder="请输入内容" />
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
import { delaySms } from '@/apis/order/afterSale'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({})
const formRef = ref()
let form = ref(props.data || {})
const loading = ref(false)

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      delaySms(form.value).then((response) => {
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
