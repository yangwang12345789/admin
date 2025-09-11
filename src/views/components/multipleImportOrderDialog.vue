<template>
  <el-dialog
    :align-center="true"
    :title="type === 'batchSend' ? '批量发货' : '批量补发'"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <el-upload
      class="upload-demo"
      drag
      ref="fileRef"
      accept=".xlsx, .xls"
      :headers="headers"
      action="''"
      :disabled="loading"
      :auto-upload="false"
      :on-progress="handleFileUploadProgress"
      :on-change="handleFileChange"
      v-model:file-list="fileList"
      enctype="multipart/form-data"
    >
      <el-icon class="el-icon--upload"><upload-filled /></el-icon>
      <div class="el-upload__text">将文件拖到此处，或 <em>点击上传</em></div>
      <template #tip>
        <div class="el-upload__tip" style="color: #4d88fe">
          <a :href="type === 'batchSend' ? orderDownloadUrl : orderDownloadUrl2">{{
            type === 'batchSend' ? '订单导入模板' : '批量补发导入模板'
          }}</a>
        </div>
        <div
          v-if="type === 'batchAgainSend'"
          class="el-upload__tip"
          style="line-height: 20px !important; margin-top: 15px"
        >
          使用备注：<br />
          1.批量补发只可对部分发货或已发货状态的订单进行操作<br />
          2. 在导入表格中，在补发物流名称和补发物流单号列，填写需要补发的信息<br />
          3. 多个物流信息以英文","隔开，例如：物流名称：顺丰,顺丰 ；物流单号：aaa,bbb <br />
          4.发货订单请详细检查商品明细，商品数量，防止发错商品，如有问题请及时联系相关采购<br />
          5.每次导入订单量不得超过6000条<br />
          6. 订单批量发货后，物流实时动态在每天00:00 更新
        </div>
        <div v-else class="el-upload__tip" style="line-height: 20px !important; margin-top: 15px">
          使用备注：<br />
          1. 多个物流信息以英文","隔开，例如：物流名称：顺丰,顺丰 ；物流单号：aaa,bbb <br />
          2.发货订单请详细检查商品明细，商品数量，防止发错商品，如有问题请及时联系相关采购<br />
          3.每次导入订单量不得超过6000条<br />
          4. 订单批量发货后，物流实时动态在每天00:00 更新
        </div>
      </template>
      <template #file="{ file }">
        <span v-if="fileList[fileList.length - 1].uid === file.uid">
          <i class="el-icon-document" /> {{ file.name }}
        </span>
        <span v-else></span>
      </template>
    </el-upload>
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
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { getToken } from '@/utils/auth'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'type', 'orderDownloadUrl'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])
const orderDownloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=订单导入模板.xls'
const orderDownloadUrl2 = VITE_APP_BASE_API + '/oss/download?fileName=批量补发导入模板.xls'

const loading = ref(false)
const fileList = ref([])
const headers = {
  adminlogintoken: getToken()
}

const close = () => {
  emit('update:modelValue', false)
}
const handleFileUploadProgress = (event, file, fileList) => {
  loading.value = true
}
const fileRef = ref()
const handleFileChange = (file, fileList) => {
  fileList.value = fileList.slice(-1)
}
// 提交上传文件
const submit = () => {
  if (!fileList.value[fileList.value.length - 1]) {
    ElMessage.error('请上传文件')
    return
  }
  emit('onSubmit', fileList.value[fileList.value.length - 1]?.raw)
}

defineExpose({
  setLoading: (v) => (loading.value = v),
  close
})
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.el-icon--upload {
  font-size: 50px !important;
}
.el-upload__tip {
  font-size: 14px;
  color: red;
  margin: 10px 0;
  line-break: 1.5;
}
</style>
