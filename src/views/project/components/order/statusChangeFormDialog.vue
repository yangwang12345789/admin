<template>
  <el-dialog
    :key="dialogKey"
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
        <span class="title">项目状态变更</span>
        <span class="subtitle">{{ data.projectName }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="撤回到" prop="projectStatus">
        <el-radio-group v-model="form.projectStatus">
          <el-radio :value="0" v-if="data.projectType != 3">待提交</el-radio>
          <template v-if="data.businessType != 4">
            <el-radio :value="1" v-show="data.projectStatus > 1">待采购主管审核</el-radio>
            <el-radio :value="2" v-show="data.projectStatus > 2">待采购总监审核</el-radio>
            <el-radio :value="3" v-show="data.projectStatus > 3">待销售审核</el-radio>
            <el-radio :value="4" v-show="data.projectStatus > 4">待销售总监审核</el-radio>
          </template>

          <el-radio :value="5" v-show="data.projectStatus === 6">待财务主管审核</el-radio>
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
import { updateProjectStatus } from '@/apis/project/order'
import { ElMessage } from 'element-plus'
const dialogKey = ref(Date.now())

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  projectStatus: [{ required: true, message: '请选择撤回到的项目状态', trigger: 'blur' }]
})

const formRef = ref()
let form = ref({
  projectStatus: 0
})
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      updateProjectStatus({
        ...props.data,
        ...form.value
      }).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('状态修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
