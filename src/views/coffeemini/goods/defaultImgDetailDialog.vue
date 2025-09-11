<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加' : type === 'view' ? '查看' : '修改'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="位置" prop="bannerName">
        <Input v-model="form.bannerName" :disabled="true" />
      </el-form-item>

      <el-form-item label="颜色" prop="fontColor">
        <Input v-model="form.fontColor" />
      </el-form-item>

      <el-form-item label="图标图片" prop="iconUrl">
        <UploadPreviewButton v-model="form.iconUrl" @onSuccess="onValidate('iconUrl')" />
      </el-form-item>
      <el-form-item label="图片" prop="bannerUrl">
        <UploadPreviewButton v-model="form.bannerUrl" @onSuccess="onValidate('bannerUrl')" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { defaultImgUpdate } from '@/apis/coffeemini/goods'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  iconUrl: [{ required: true, message: '请上传编辑图标图片', trigger: 'change' }],
  bannerUrl: [{ required: true, message: '请上传图片', trigger: 'change' }]
})
const onValidate = (name) => {
  formRef.value.validateField(name)
}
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

      defaultImgUpdate(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success(props.type === 'add' ? '新增成功' : '修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
