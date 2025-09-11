<template>
  <el-dialog
    :align-center="true"
    title="编辑"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="位置" prop="bannerName">
        <Input v-model="form.bannerName" :disabled="true" />
      </el-form-item>
      <el-form-item label="尺寸" prop="urlSize">
        <Input v-model="form.urlSize" :disabled="true" />
      </el-form-item>
      <template v-if="form.urlScene == 1">
        <el-form-item label="轮播图" prop="bannerUrl" class="input-required">
          <UploadList
            type="picture-card"
            accept=".jpg,.jpeg,.png"
            :limit="5"
            v-model="form.bannerUrl"
            @onSuccess="onValidate('bannerUrl')"
            ref="bannerUrlRef"
          />
        </el-form-item>
      </template>
      <template v-else>
        <el-form-item label="图片" prop="bannerUrl">
          <UploadPreviewButton
            v-model="form.bannerUrl"
            :limit="1"
            @onSuccess="onValidate('bannerUrl')"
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
import { updateMallGiftImg } from '@/apis/applets/goods'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  bannerUrl: [{ required: true, message: '请上传轮播图', trigger: 'change' }]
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
const bannerUrlRef = ref()
watchEffect(() => {
  if (props.data?.bannerUrl) {
    bannerUrlRef.value?.setFileList(props.data.bannerUrl)
  }
})
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let bannerUrl = form.value.bannerUrl

      if (form.value.bannerUrl && Array.isArray(form.value.bannerUrl)) {
        bannerUrl = form.value.bannerUrl.map((item) => item?.fileUrl).join(',')
      }
      updateMallGiftImg({
        ...form.value,
        bannerUrl: bannerUrl || ''
      }).then((response) => {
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
