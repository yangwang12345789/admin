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
import { batchAuditGoods } from '@/apis/distributor/review'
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
        recordIds: props.data.recordIds,
        operateRemark: form.value.operateRemark
      }
      // 1 销售审核通过
      // 2.销售主管审核通过
      // 3. 财务审核通过
      // 4. 总经办审核通过
      // 5. 销售审核驳回
      // 6.销售主管审核驳回
      // 7.财务审核驳回
      // 8.总经办审核驳回
      const successStatus = {
        openAudit: 1,
        saleLeaderAudit: 2,
        finAudit: 3,
        gmoAudit: 4
      }

      const refuseTypeStatus = {
        openAudit: 5,
        saleLeaderAudit: 6,
        finAudit: 7,
        gmoAudit: 8
      }
      formData.operateType =
        type === 'refuse'
          ? refuseTypeStatus[props.data.auditType]
          : successStatus[props.data.auditType]

      if (type === 'refuse' && !form.value.operateRemark) {
        ElMessage.error('请输入审核备注')
        return
      }
      type === 'refuse' ? (refuseLoading.value = true) : (passLoading.value = true)

      batchAuditGoods(formData).then((response) => {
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
