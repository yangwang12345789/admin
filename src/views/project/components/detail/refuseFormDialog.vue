<template>
  <el-dialog
    :align-center="true"
    title="审核驳回"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="驳回原因" prop="auditRemark" style="width: 90%">
        <Input v-model="form.auditRemark" type="textarea" placeholder="请输入审核驳回原因" />
      </el-form-item>

      <el-form-item label="撤回到" prop="projectStatus">
        <el-radio-group v-model="form.projectStatus">
          <template v-if="data.projectType !== 3">
            <el-radio :value="0">待提交</el-radio>
            <template v-if="data.businessType != 4">
              <el-radio :value="1" v-show="data.projectStatus > 1">待采购主管审核</el-radio>
              <el-radio :value="2" v-show="data.projectStatus > 2">待采购总监审核</el-radio>
              <el-radio :value="3" v-show="data.projectStatus > 3">待销售审核</el-radio>
              <el-radio :value="4" v-show="data.projectStatus > 4">待销售总监审核</el-radio>
            </template>
            <el-radio :value="5" v-show="data.projectStatus === 6">待财务主管审核</el-radio>
          </template>
          <el-radio v-else :value="1">待采购主管审核</el-radio>
        </el-radio-group>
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
import {
  dgmAuditRefuse,
  salesAuditRefuse,
  salesDirAuditRefuse,
  finAuditRefuse
} from '@/apis/project/order'
import { ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
const router = useRouter()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  projectStatus: [{ required: true, message: '请选择撤回到的审核环节', trigger: 'blur' }],
  auditRemark: [{ required: true, message: '请填写驳回原因', trigger: 'blur' }]
})

const formRef = ref()
let form = ref({})
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      if (props.data.projectId != undefined) {
        let func
        if (props.type === 'dgmAudit') {
          func = dgmAuditRefuse
        } else if (props.type === 'salesAudit') {
          func = salesAuditRefuse
        } else if (props.type === 'salesDirAudit') {
          func = salesDirAuditRefuse
        } else if (props.type === 'finAudit') {
          func = finAuditRefuse
        }
        func({
          ...form.value,
          projectId: props.data.projectId
        }).then((response) => {
          loading.value = false
          if (response.resCode == '200') {
            close()
            ElMessage.success('驳回成功')
            emit('onRefresh')
          }
        })
      }
    }
  })
}
</script>
