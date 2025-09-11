<template>
  <el-dialog
    :align-center="true"
    title="发起退款"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="退款原因" prop="reasonName">
        <el-select
          v-model="form.reasonName"
          placeholder="请选择退款原因"
          clearable
          @change="handleReasonChange"
        >
          <el-option
            v-for="dict in reasonOptions"
            :key="dict.value"
            :label="dict.label"
            :value="dict.label"
          />
        </el-select>
      </el-form-item>

      <template v-if="form.reasonName == '其他'">
        <el-form-item
          label="其他原因"
          prop="operateRemark"
          :rules="[{ required: true, message: '请输入其他原因', trigger: 'blur' }]"
        >
          <Input
            v-model="form.operateRemark"
            type="textarea"
            :rows="4"
            placeholder="请输入其他原因"
          />
        </el-form-item>
      </template>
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
import { reasonOptions } from '@/apis/order/order'
import { applyRefund } from '@/apis/order/afterSale'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  reasonName: [{ required: true, message: '请选择退款原因', trigger: 'change' }]
})
const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const handleReasonChange = (val) => {
  if (val !== '其他') {
    form.value.operateRemark = ''
  }
}
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let formData = {
        odId: form.value.odId,
        orderRefundId: form.value.orderRefundId
      }
      if (form.value.reasonName !== '其他') {
        formData.operateRemark = form.value.reasonName
      } else {
        formData.operateRemark = form.value.operateRemark
      }

      applyRefund(formData).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('申请退款成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
