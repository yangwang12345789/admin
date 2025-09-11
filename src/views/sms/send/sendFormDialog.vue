<template>
  <el-dialog
    :align-center="true"
    title="批量发送"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="短信签名" prop="signName">
        <AutoComplete
          v-model="form.signName"
          placeholder="请输入短信签名"
          :suggestionsApi="getAllSign"
          valueKey="signId"
          nameKey="signName"
          @select="onSelectSign"
        />
      </el-form-item>

      <el-form-item label="上传文件" prop="file">
        <el-upload
          class="upload-demo"
          drag
          accept=".xlsx, .xls"
          :auto-upload="false"
          v-model:file-list="fileList"
        >
          <el-icon class="el-icon--upload"><upload-filled /></el-icon>
          <div class="el-upload__text">将文件拖到此处，或 <em>点击上传</em></div>
          <div class="link">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
          <template #tip
            ><span class="tip">提示：仅允许导入“xls”或“xlsx”格式文件！ </span></template
          >
        </el-upload>
        <div class="red">
          上传的表格中，第一列固定为手机号。第二列替换变量{1}，第三列替换变量{2}，以此类推...
        </div>
      </el-form-item>
      <el-form-item label="短信内容" prop="content">
        <Input v-model="form.content" type="textarea" placeholder="请输入短信内容" :rows="4" />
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
import { importSendBatch } from '@/apis/sms/send'
import { getAllSign } from '@/apis/sms/sign'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'

const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=短信发送参数表.xls'
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const onSelectSign = (val) => {
  form.value.signId = val.signId
  form.value.signName = val.signName
}

const rules = ref({
  signName: [
    {
      required: true,
      message: '请输入短信签名',
      trigger: 'blur'
    }
  ],
  content: [
    {
      required: true,
      message: '请输入短信内容',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
const fileList = ref([])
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
      const formData = new FormData()

      formData.append('file', fileList.value[fileList.value.length - 1].raw)
      formData.append('signName', form.value.signName)
      formData.append('content', form.value.content)

      importSendBatch(formData).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('发送成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
<style lang="scss" scoped>
.red {
  line-height: 1.5;
}
</style>
