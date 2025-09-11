<script setup>
import { ref, reactive, computed } from 'vue'
import { updatePassword } from '@/apis/common'
import { ElMessage } from 'element-plus'
import useAuthStore from '@/stores/useAuthStore'
const userStore = useAuthStore()
const name = computed(() => userStore.user?.showname)
const ruleFormRef = ref()
const userForm = ref({})
const visible = ref(false)
const equalToPassword = (rule, value, callback) => {
  if (userForm.value.newPassword !== value) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}
// 表单验证规则
const validatePassword = (rule, value, callback) => {
  const passwordRegex = /^(?=.*[0-9])(?=.*[a-zA-Z])[a-zA-Z0-9]{8,}$/
  if (!value || value.length < 6) {
    callback(new Error('密码不能少于6位'))
  } else if (value && !passwordRegex.test(value)) {
    callback(new Error('密码必须包含数字和字母，不能为特殊字符，且至少为8位'))
  } else {
    callback()
  }
}

const prop = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue', 'logout'])

const pswFormRules = reactive({
  password: [
    {
      required: true,
      message: '旧密码不能为空',
      trigger: 'blur'
    }
  ],
  newPassword: [
    {
      required: true,
      message: '新密码不能为空',
      trigger: 'blur'
    },
    { validator: validatePassword, trigger: 'blur' }
  ],
  confirmPassword: [
    {
      required: true,
      message: '确认密码不能为空',
      trigger: 'blur'
    },
    {
      required: true,
      validator: equalToPassword,
      trigger: 'blur'
    }
  ]
})
const closeDialog = () => {
  emit('update:modelValue', false)
}
const submitForm = async (formEl) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      const { confirmPassword, ...formData } = userForm.value
      updatePassword(formData).then((response) => {
        if (response.resCode == '200') {
          closeDialog()
          ElMessage.success('修改成功')
          // 注销重新登陆
          emit('logout')
          visible.value = false
        }
      })
    } else {
      console.log('error submit!', fields)
    }
  })
}
</script>

<template>
  <el-dialog
    :align-center="true"
    title="修改密码"
    :model-value="modelValue"
    width="500px"
    append-to-body
    :close-on-click-modal="false"
    center
    @close="closeDialog"
  >
    <el-form ref="ruleFormRef" :model="userForm" :rules="pswFormRules" label-width="80px">
      <el-form-item label="登录账号" prop="name">
        <Input v-model="name" :disabled="true" />
      </el-form-item>
      <el-form-item label="旧密码" prop="password">
        <Input v-model="userForm.password" placeholder="请输入旧密码" type="password" />
      </el-form-item>
      <el-form-item label="新密码" prop="newPassword">
        <Input
          v-model="userForm.newPassword"
          placeholder="请输入新密码"
          maxlength="12"
          type="password"
        />
      </el-form-item>
      <el-form-item label="确认密码" prop="confirmPassword">
        <Input
          v-model="userForm.confirmPassword"
          placeholder="请确认密码"
          maxlength="12"
          type="password"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="closeDialog">关闭</el-button>
        <el-button type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
      </div>
    </template>
  </el-dialog>
</template>
