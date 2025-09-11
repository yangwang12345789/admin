<template>
  <el-dialog
    :align-center="true"
    :title="title"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <slot name="top"></slot>
    <el-upload
      class="upload-demo"
      drag
      :multiple="false"
      ref="fileRef"
      accept=".xlsx, .xls"
      :headers="headers"
      :action="action || ''"
      :disabled="uploadLoading"
      :auto-upload="action ? true : false"
      :on-progress="handleFileUploadProgress"
      :on-change="handleFileChange"
      :on-success="handleFileSuccess"
      v-model:file-list="fileList"
      enctype="multipart/form-data"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <div class="el-upload__text">将文件拖到此处，或 <em>点击上传</em></div>
      <slot name="download"></slot>
      <template #tip
        ><span class="tip">提示：仅允许导入“xls”或“xlsx”格式文件！ </span
        ><span class="tip"> <slot name="tip"></slot></span
      ></template>

      <template #file="{ file }">
        <span v-if="fileList[fileList.length - 1].uid === file.uid">
          <i class="el-icon-document" /> {{ file.name }}
        </span>
        <span v-else></span>
      </template>
    </el-upload>
    <slot name="bottom" :formData="fileList"></slot>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <slot name="footer"></slot>
        <el-button
          :disabled="fileList.length === 0"
          type="primary"
          :loading="loading"
          @click="submit"
          >{{ confirmText || '确 定' }}</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'action', 'title', 'confirmText'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const loading = ref(false)
const fileList = ref([])
const headers = {
  adminlogintoken: getToken()
}

const close = () => {
  fileRef.value?.clearFiles()
  emit('update:modelValue', false)
}
const uploadLoading = ref(false)
const handleFileUploadProgress = (event, file, fileList) => {
  uploadLoading.value = true
}
const fileRef = ref()
const handleFileChange = (file, fileList) => {
  fileList.value = fileList.slice(-1)
}
const actionRes = ref()
const handleFileSuccess = (res) => {
  uploadLoading.value = false
  if (res.resCode !== '200') {
    ElMessage.error(res.msg)
    return
  }
  actionRes.value = res.data
}

// 提交上传文件
const submit = () => {
  if (fileList.value.length === 0) {
    ElMessage.error('请上传文件')
    return
  }
  if (props.action) {
    emit('onSubmit', actionRes.value)
    return
  }
  emit('onSubmit', fileList.value[fileList.value.length - 1].raw, fileList.value)
}

defineExpose({
  setLoading: (v) => (uploadLoading.value = v),
  close,
  getFileList: () => {
    return fileList.value
  }
})
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.el-icon--upload {
  font-size: 50px !important;
}
.tip {
  display: block;
  font-size: 14px;
  color: red;
  margin: 10px 0;
  line-break: 1.5;
}
.el-upload__text {
  margin-bottom: 12px;
}
</style>
