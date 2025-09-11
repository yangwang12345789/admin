<template>
  <el-dialog
    :align-center="true"
    title="补充附件"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="补充附件" prop="supplementFileList">
        <UploadList
          v-model="form.supplementFileList"
          @onSuccess="onValidate('supplementFileList')"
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
import { supplementData } from '@/apis/project/order'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  supplementFileList: [{ required: true, message: '补充附件不能为空', trigger: 'change' }]
})

const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      supplementData(form.value).then((response) => {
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
