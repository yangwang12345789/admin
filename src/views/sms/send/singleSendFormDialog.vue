<template>
  <el-dialog
    :align-center="true"
    title="单条发送"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="手机号" prop="mobile">
        <Input v-model="form.mobile" maxlength="11" placeholder="请输入供应商手机号" />
      </el-form-item>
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
import { sendSms } from '@/apis/sms/send'
import { getAllSign } from '@/apis/sms/sign'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()

const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const onSelectSign = (val) => {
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
  ],
  mobile: [
    { required: true, message: '手机号不能为空', trigger: 'blur' },
    {
      validator: validatorPhone,
      message: '请输入有效的手机号',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()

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

      sendSms(form.value).then((response) => {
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
