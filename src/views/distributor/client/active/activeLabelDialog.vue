<template>
  <el-dialog
    :align-center="true"
    title="配置精选信息"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="精选标签" prop="handpickLabel">
        <Input
          v-model="form.handpickLabel"
          type="textarea"
          maxlength="14"
          :rows="4"
          placeholder="简述精选产品标签，必须是14字以内，勿超！"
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
import { updateHandpickLabel } from '@/apis/distributor/active'
import { ElMessage } from 'element-plus'
import { cloneDeep } from 'lodash'

const props = defineProps(['modelValue', 'data', 'hasSubmit'])
const emit = defineEmits(['update:modelValue', 'onRefresh', 'onSubmit'])

const rules = ref({})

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
      if (props.hasSubmit) {
        emit('onSubmit', cloneDeep(form.value))
        emit('update:modelValue', false)
        return
      }

      loading.value = true
      updateHandpickLabel(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
