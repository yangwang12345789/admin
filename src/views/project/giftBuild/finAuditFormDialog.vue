<template>
  <el-dialog
    :align-center="true"
    title="审核"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="项目编号" prop="projectNo">
        <Input
          v-model="auditForm.projectNo"
          :disabled="!!auditForm.projectNo"
          placeholder="请输入项目编号"
        />
      </el-form-item>

      <el-form-item label="审核备注" prop="operatorRemark">
        <Input v-model="auditForm.operatorRemark" type="textarea" placeholder="请输入审核备注" />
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
import { boxApplyFinAuditPass } from '@/apis/project/giftBuild'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  projectNo: [{ required: true, message: '请填写项目编号', trigger: 'blur' }],
  operatorRemark: [{ required: true, message: '请填写审核备注', trigger: 'blur' }]
})
const formRef = ref()
let form = ref(props.data)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const loading = ref(false)
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      boxApplyFinAuditPass(form.value).then((response) => {
        loading.value = false
        if (response.resCode === '200') {
          ElMessage.success('审核成功')
          close()
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
</style>
