<template>
  <div v-bind="$attrs" class="inline-block" @click="dialogVisible = true">
    <slot></slot>
  </div>
  <el-dialog
    :align-center="true"
    :title="importType === 'check' ? '采购对账导入' : '财务对账导入'"
    v-model="dialogVisible"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form>
      <el-upload
        class="upload-demo"
        drag
        ref="fileRef"
        accept=".xlsx, .xls"
        :headers="headers"
        action="''"
        :disabled="uploadLoading"
        :auto-upload="false"
        :on-progress="handleFileUploadProgress"
        :on-change="handleFileChange"
        v-model:file-list="fileList"
        enctype="multipart/form-data"
      >
        <el-icon class="el-icon--upload"><upload-filled /></el-icon>
        <div class="el-upload__text">将文件拖到此处，或 <em>点击上传</em></div>
        <p class="link">
          <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
        </p>
        <template #tip><span class="tip">提示：仅允许导入“xls”或“xlsx”格式文件！ </span></template>
        <template #file="{ file }">
          <span v-if="fileList[fileList.length - 1].uid === file.uid">
            <i class="el-icon-document" /> {{ file.name }}
          </span>
          <span v-else></span>
        </template>
      </el-upload>
      <el-form-item label="返回信息" prop="resultMap" style="width: 90%; margin-top: 20px">
        <Input v-model="resultMap" type="textarea" :rows="3" :disabled="true" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" :loading="checkLoading" @click="submitFileForm('check')"
          >核对订单</el-button
        >
        <el-button type="primary" :loading="loading" @click="submitFileForm('import')"
          >导入</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
const props = defineProps(['importType', 'downloadUrl', 'url', 'checkApi', 'submitApi'])
const emit = defineEmits(['onRefresh'])
const dialogVisible = ref(false)
const resultMap = ref()
const loading = ref(false)
const checkLoading = ref(false)
const fileList = ref([])
const fileRef = ref()
const headers = {
  adminlogintoken: getToken()
}
const downloadUrl =
  props.downloadUrl || VITE_APP_BASE_API + '/oss/download?fileName=订单导入模板.xls'
const close = () => {
  resultMap.value = undefined
  fileRef.value?.clearFiles()
  dialogVisible.value = false
}
const uploadLoading = ref(false)
const handleFileUploadProgress = (event, file, fileList) => {
  uploadLoading.value = true
}
const handleFileChange = (file, _fileList) => {
  fileList.value = _fileList.slice(-1)
}

const submitFileForm = (type) => {
  if (!fileList.value.length) {
    ElMessage.error('请导入数据')
    return
  }
  const formData = new FormData()
  formData.append('file', fileList.value[fileList.value.length - 1]?.raw)
  let func, callback
  if (type === 'check') {
    checkLoading.value = true
    func = props.checkApi
    callback = (response) => {
      checkLoading.value = false
      if (response.resCode === '200') {
        resultMap.value =
          '可导入订单' + response.data?.totalAll + '条，总结算价为' + response.data?.priceTotal
        ElMessage.success('核对成功')
      }
    }
  }
  if (type === 'import') {
    loading.value = true
    func = props.submitApi
    callback = (response) => {
      loading.value = false
      if (response.resCode === '200') {
        close()
        ElMessage.success('导入成功')
        emit('onRefresh')
      }
    }
  }

  func(formData)
    .then((response) => {
      callback(response)
    })
    .catch((err) => {
      loading.value = false
      checkLoading.value = false
    })
}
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
