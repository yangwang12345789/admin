<template>
  <el-dialog
    :align-center="true"
    :title="type === 'view' ? '查看' : '批量发送邮箱'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="100px"
      :disabled="type === 'view'"
    >
      <el-form-item label="邮件名称" prop="emailName">
        <Input v-model="form.emailName" placeholder="请输入邮件名称" />
      </el-form-item>

      <el-form-item label="发送人" prop="sendFromEmail" class="input-required">
        <AutoComplete
          v-model="form.sendFromEmail"
          placeholder="请输入发送人"
          @select="onSelectName"
          @blur="onValidate('sendFromEmail')"
          :suggestionsApi="querySendFromEmailListByEmail"
          valueKey="fromInfoId"
          nameKey="sendFromEmail"
          arrayKey="sendFromEmailList"
          style="width: 100%"
        />
      </el-form-item>

      <div class="flex">
        <el-form-item label="发送模版" prop="emailTempName" class="input-required" style="flex: 1">
          <AutoComplete
            v-model="form.emailTempName"
            placeholder="请输入发送模版"
            @select="onSelectTemplate"
            @blur="onValidate('emailTempName')"
            :suggestionsApi="querySearchEmailTempList"
            valueKey="tempId"
            nameKey="emailTempName"
            arrayKey="list"
          />
        </el-form-item>
        <el-form-item
          label-width="0"
          v-if="form.emailTempId"
          class="link"
          @click="onPreview(form.emailTempId)"
          >预览</el-form-item
        >
      </div>

      <el-form-item label="邮件主题" prop="emailSubject">
        <Input v-model="form.emailSubject" placeholder="请输入邮件主题" />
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
import { querySearchEmailTempList } from '@/apis/email/template'
import { importSendBatch, querySendFromEmailListByEmail } from '@/apis/email/send'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'

const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=收件人信息模板表.xls'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh', 'onPreview'])

const onSelectName = (val) => {
  form.value.fromInfoId = val.fromInfoId
  form.value.sendFromEmail = val.sendFromEmail
}

const onSelectTemplate = (val) => {
  form.value.emailTempId = val.emailTempId
  form.value.emailTempName = val.emailTempName
}

const onPreview = (id) => {
  emit('onPreview', id)
}
const formRef = ref()
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  emailName: [{ required: true, message: '邮件名称不能为空', trigger: 'blur' }],
  emailSubject: [{ required: true, message: '邮件主题不能为空', trigger: 'blur' }]
})

const fileList = ref([])
let form = ref(props.data)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      const formData = new FormData()

      formData.append('receiveInfoFile', fileList.value[fileList.value.length - 1].raw)
      formData.append('emailTempId', form.value.emailTempId)
      formData.append('emailName', form.value.emailName)
      formData.append('emailSubject', form.value.emailSubject)
      formData.append('fromInfoId', form.value.fromInfoId)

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
