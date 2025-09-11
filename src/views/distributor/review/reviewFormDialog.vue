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
        <span class="title">{{ data.title }}</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="审核备注" prop="operateRemark">
        <Input v-model="form.operateRemark" type="textarea" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="danger" :loading="refuseLoading" @click="submit('refuse')"
          >审核拒绝</el-button
        >
        <el-button type="primary" :loading="passLoading" @click="submit('pass')"
          >审核通过</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

import {
  salesAuditPass,
  salesAuditRefuse,
  salesLeaderAuditPass,
  salesLeaderAuditRefuse,
  finAuditPass,
  finAuditRefuse,
  gmoAuditPass,
  gmoAuditRefuse
} from '@/apis/distributor/review'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({})
const formRef = ref()
let form = ref({})
const refuseLoading = ref(false)
const passLoading = ref(false)

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = (type) => {
  formRef.value.validate((valid) => {
    if (valid) {
      const formData = {
        recordId: props.data.recordId,
        operateRemark: form.value.operateRemark
      }
      const successFunc = {
        openAudit: salesAuditPass,
        saleLeaderAudit: salesLeaderAuditPass,
        finAudit: finAuditPass,
        gmoAudit: gmoAuditPass
      }

      const refuseTypeFunc = {
        openAudit: salesAuditRefuse,
        saleLeaderAudit: salesLeaderAuditRefuse,
        finAudit: finAuditRefuse,
        gmoAudit: gmoAuditRefuse
      }

      if (type === 'refuse' && !form.value.operateRemark) {
        ElMessage.error('请输入审核备注')
        return
      }
      type === 'refuse' ? (refuseLoading.value = true) : (passLoading.value = true)
      let func =
        type === 'refuse' ? refuseTypeFunc[props.data.auditType] : successFunc[props.data.auditType]
      func(formData).then((response) => {
        type === 'refuse' ? (refuseLoading.value = false) : (passLoading.value = false)
        if (response.resCode == '200') {
          close()
          ElMessage.success(type === 'refuse' ? '审核驳回成功' : '审核通过成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
