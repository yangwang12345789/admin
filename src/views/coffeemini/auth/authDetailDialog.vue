<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '新增' : type === 'eidt' ? '编辑' : '查看'"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      :disabled="type === 'view'"
    >
      <el-form-item label="授权编码" prop="authCode">
        <Input v-model="form.authCode" placeholder="请输入授权编码" />
      </el-form-item>

      <el-form-item label="客户名称" prop="client">
        <Input v-model="form.client" placeholder="请输入客户名称" />
      </el-form-item>

      <el-form-item label="客户联系人" prop="contactName">
        <Input v-model="form.contactName" placeholder="请输入客户联系人" />
      </el-form-item>

      <el-form-item label="客户联系人电话" prop="contactMobile">
        <Input v-model="form.contactMobile" placeholder="请输入客户联系人电话" />
      </el-form-item>

      <el-form-item label="授权产品" prop="authProduct">
        <Input type="textarea" v-model="form.authProduct" placeholder="请输入授权产品" />
      </el-form-item>

      <el-form-item label="授权渠道" prop="authChannel">
        <Input type="textarea" v-model="form.authChannel" placeholder="请输入授权渠道" />
      </el-form-item>

      <el-form-item label="授权性质" prop="authNature">
        <Input v-model="form.authNature" placeholder="请输入授权性质" />
      </el-form-item>

      <el-form-item label="授权备注" prop="authRemark">
        <Input type="textarea" v-model="form.authRemark" placeholder="请输入授权备注" />
      </el-form-item>

      <el-form-item label="授权开始日期" prop="authStartTime">
        <el-date-picker
          v-model="form.authStartTime"
          type="date"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          placeholder="选择有效日期"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="授权结束日期" prop="authEndTime">
        <el-date-picker
          v-model="form.authEndTime"
          type="date"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          placeholder="选择有效日期"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="授权书" prop="authFileDTO" class="upload">
        <UploadList
          tips="该附件只支持jpg，png,pdf，不得超过20M"
          accept=".jpg,.jpeg,.png,.pdf"
          :limit="1"
          v-model="form.authFileDTO"
          @onSuccess="onValidate('authFileDTO')"
          :disabled="type === 'view'"
          ref="authFileDTORef"
        />
      </el-form-item>

      <el-form-item label="客户承诺书" prop="promiseFileDTO" class="upload">
        <UploadList
          tips="该附件只支持jpg，png,pdf，不得超过20M"
          accept=".jpg,.jpeg,.png,.pdf"
          :limit="1"
          v-model="form.promiseFileDTO"
          @onSuccess="onValidate('promiseFileDTO')"
          :disabled="type === 'view'"
          ref="promiseFileDTORef"
        />
      </el-form-item>

      <el-form-item label="其他资料" prop="otherFileList" class="upload">
        <UploadList
          tips="该附件只支持jpg，png,pdf，不得超过20M"
          accept=".jpg,.jpeg,.png,.pdf"
          :limit="30"
          v-model="form.otherFileList"
          @onSuccess="onValidate('otherFileList')"
          :disabled="type === 'view'"
          ref="otherFileListRef"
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
import { ref, watchEffect } from 'vue'
import { insertCoffeeAuth, updateCoffeeAuth } from '@/apis/coffeemini/auth'
import { ElMessage } from 'element-plus'
import { outputDateAppendHSM } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()
import dayjs from 'dayjs'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const disabledDate = (rule, value, callback, type) => {
  if (
    type === 'start' &&
    form.value.authEndTime &&
    dayjs(value).isAfter(dayjs(form.value.authEndTime))
  ) {
    callback(new Error(rule.message))
  } else if (
    type === 'end' &&
    form.value.authStartTime &&
    dayjs(value).isBefore(dayjs(form.value.authStartTime))
  ) {
    callback(new Error(rule.message))
  } else {
    callback()
  }
}
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  authCode: [{ required: true, message: '授权编码不能为空', trigger: 'blur' }],
  client: [{ required: true, message: '客户名称不能为空', trigger: 'blur' }],
  contactName: [{ required: true, message: '客户联系人不能为空', trigger: 'blur' }],
  authProduct: [{ required: true, message: '授权产品不能为空', trigger: 'blur' }],
  authChannel: [{ required: true, message: '授权渠道不能为空', trigger: 'blur' }],
  authNature: [{ required: true, message: '授权性质不能为空', trigger: 'blur' }],
  contactMobile: [
    {
      required: true,
      trigger: 'blur',
      validator: validatorPhone
    }
  ],
  authFileDTO: [
    {
      required: true,
      message: '授权书不能为空',
      trigger: 'change'
    }
  ],
  promiseFileDTO: [
    {
      required: true,
      message: '客户承诺书不能为空',
      trigger: 'change'
    }
  ],
  authStartTime: [
    { required: true, message: '开始时间不能为空', trigger: 'change' },
    {
      message: '开始时间不得大于结束时间',
      trigger: 'change',
      validator: (rule, value, callback) => disabledDate(rule, value, callback, 'start')
    }
  ],
  authEndTime: [
    { required: true, message: '结束时间不能为空', trigger: 'change' },
    {
      message: '开始时间不得大于结束时间',
      trigger: 'change',
      validator: (rule, value, callback) => disabledDate(rule, value, callback, 'end')
    }
  ]
})
const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const authFileDTORef = ref()
const promiseFileDTORef = ref()
const otherFileListRef = ref()
watchEffect(() => {
  if (props.data.authFileDTO) {
    authFileDTORef.value?.setFileList(props.data.authFileDTO)
  }
  if (props.data.promiseFileDTO) {
    promiseFileDTORef.value?.setFileList(props.data.promiseFileDTO)
  }

  if (props.data.otherFileList) {
    otherFileListRef.value?.setFileList(props.data.otherFileList)
  }
})

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = updateCoffeeAuth
      if (props.type === 'add') {
        func = insertCoffeeAuth
      }

      const { authStartTime, authEndTime, authFileDTO, promiseFileDTO, ...formData } = form.value
      func({
        ...formData,
        authFileDTO: form.value.authFileDTO[0],
        promiseFileDTO: form.value.promiseFileDTO[0],
        authStartTime: outputDateAppendHSM(authStartTime),
        authEndTime: outputDateAppendHSM(authEndTime)
      }).then((response) => {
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
