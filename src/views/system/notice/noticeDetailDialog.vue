<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加消息公告' : type === 'view' ? '查看消息公告' : '修改消息公告'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="消息标题" prop="noticeTitle">
        <Input v-model="form.noticeTitle" placeholder="请输入消息标题" />
      </el-form-item>

      <el-form-item label="消息内容" prop="content">
        <HighEdior v-model="form.content" ref="editorRef" />
      </el-form-item>

      <el-form-item label="通知类型" prop="noticeType">
        <el-select v-model="form.noticeType" placeholder="通知类型" style="width: 100%">
          <el-option
            v-for="dict in noticeTypeOptions.filter((item) => item.value !== '')"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      <template v-if="form.noticeType == 3">
        <el-form-item label="上传banner" prop="bannerUrl" class="input-required">
          <UploadPreviewButton v-model="form.bannerUrl" @onSuccess="onValidate('bannerUrl')" />
        </el-form-item>
        <el-form-item label="banner位置" prop="bannerPosition" class="input-required">
          <el-radio-group v-model="form.bannerPosition">
            <el-radio :label="0">活动前</el-radio>
            <el-radio :label="1">活动后</el-radio>
          </el-radio-group>
        </el-form-item>
      </template>

      <el-form-item label="消息状态" prop="noticeStatus">
        <el-radio-group v-model="form.noticeStatus">
          <el-radio v-for="dict in noticeStatusOptions" :key="dict.value" :value="dict.value"
            >{{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import {
  addNotice,
  updateNotice,
  noticeTypeOptions,
  noticeStatusOptions
} from '@/apis/system/notice'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  noticeTitle: [{ required: true, message: '消息标题不能为空', trigger: 'blur' }],
  content: [{ required: true, message: '消息内容不能为空', trigger: 'blur' }],
  noticeType: [{ required: true, message: '通知类型不能为空', trigger: 'change' }],
  noticeStatus: [{ required: true, message: '消息状态不能为空', trigger: 'change' }],
  bannerUrl: [{ required: true, message: 'banner不能为空', trigger: 'change' }]
})
const editorRef = ref()
const formRef = ref()
const onValidate = (name) => {
  formRef.value.validateField(name)
}
let form = ref(Object.assign({ noticeStatus: 0 }, props.data))
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addNotice
      if (props.type === 'edit') {
        func = updateNotice
      }
      func(form.value).then((response) => {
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
