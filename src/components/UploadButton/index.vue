<template>
  <el-upload
    class="avatar-uploader"
    :headers="headers"
    :action="url"
    :show-file-list="false"
    :on-success="onSuccess"
    :on-remove="handleRemove"
    :before-upload="beforeUploadHandle"
    :accept="accept"
    :disabled="disabled"
  >
    <img v-if="modelValue" :src="modelValue" class="avatar" />
    <el-button v-else type="primary" icon="Plus" plain :disabled="disabled">上传</el-button>
  </el-upload>
</template>

<script setup>
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'

const props = defineProps({
  modelValue: {
    default: ''
  },
  accept: {
    type: String,
    default: '.jpg,.jpeg,.png'
  },
  url: {
    type: String,
    default: '/oss/updateFile'
  },
  disabled: {
    type: Boolean,
    default: false
  }
})
const emit = defineEmits(['update:modelValue', 'onSuccess'])
const headers = {
  adminlogintoken: getToken()
}
const url = VITE_APP_BASE_API + props.url

const onSuccess = (response, file, fileList) => {
  if (response && response.resCode == '200') {
    emit('update:modelValue', response.data.fileUrl)
    emit('onSuccess')
  } else {
    ElMessage.error(response.msg)
  }
}
// 上传之前
const beforeUploadHandle = (file) => {
  if (file.name == undefined) {
    ElMessage.error('请选择要上传的文件！')
    return false
  }

  const isLt1M = file.size / 1024 / 1024 < 2
  if (!isLt1M) {
    ElMessage.error('上传文件大小不能超过 2MB!')
    return false
  }
}
const handleRemove = (file, fileList) => {
  emit('update:modelValue', '')
  emit('onSuccess')
}
</script>
<style lang="scss" scoped>
.avatar {
  width: 80px;
  height: 80px;
}
</style>
