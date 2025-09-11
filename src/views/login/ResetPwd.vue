<template>
  <div class="forget_password">
    <h1 class="logo">
      <router-link to="/dashboard">
        <img src="@/assets/images/logo.png" alt="logo" />
      </router-link>
    </h1>

    <el-form
      ref="loginFormRef"
      :model="loginForm"
      :rules="loginRules"
      class="login-form"
      autocomplete="on"
      label-position="left"
    >
      <div class="title-container">
        <h3 class="title">修改密码</h3>
        <div class="subtitle">系统检测到您的密码强度不足，请立即修改密码。</div>
      </div>

      <el-form-item prop="username">
        <Input
          v-model="username"
          placeholder="请输入登录账号"
          name="username"
          type="text"
          size="large"
          prefix-icon="UserFilled"
          :disabled="true"
        />
      </el-form-item>

      <el-form-item prop="password">
        <div class="form-item-wrapper">
          <el-input
            ref="oldPasswordInput"
            v-model="loginForm.password"
            :type="passwordType.old"
            placeholder="请输入旧密码"
            name="password"
            tabindex="2"
            autocomplete="on"
            size="large"
            prefix-icon="lock"
            @keyup="checkCapslock"
            @blur="capsTooltip = false"
            @keyup.enter="handleLogin"
          />
          <span class="show-pwd" @click="toggleOldPasswordVisibility">
            <svg-icon :icon-class="passwordType.old === 'password' ? 'eye' : 'eye-open'" />
          </span>
        </div>
      </el-form-item>

      <el-form-item prop="newPassword">
        <div class="form-item-wrapper">
          <el-input
            ref="newPasswordInput"
            v-model="loginForm.newPassword"
            :type="passwordType.new"
            placeholder="请设置新密码"
            name="newPassword"
            tabindex="3"
            autocomplete="on"
            size="large"
            prefix-icon="lock"
            @keyup="checkCapslock"
            @blur="capsTooltip = false"
            @keyup.enter="handleLogin"
          />
          <span class="show-pwd" @click="toggleNewPasswordVisibility">
            <svg-icon :icon-class="passwordType.new === 'password' ? 'eye' : 'eye-open'" />
          </span>
        </div>
      </el-form-item>

      <el-form-item prop="confirmPassword">
        <div class="form-item-wrapper">
          <el-input
            ref="confirmPasswordInput"
            v-model="loginForm.confirmPassword"
            :type="passwordType.confirm"
            placeholder="请再次确认新密码"
            name="confirmPassword"
            tabindex="4"
            autocomplete="on"
            size="large"
            prefix-icon="lock"
            @keyup="checkCapslock"
            @blur="capsTooltip = false"
            @keyup.enter="handleLogin"
          />
          <span class="show-pwd" @click="toggleConfirmPasswordVisibility">
            <svg-icon :icon-class="passwordType.confirm === 'password' ? 'eye' : 'eye-open'" />
          </span>
        </div>
      </el-form-item>

      <el-button
        :loading="loading"
        type="primary"
        size="large"
        class="submit-btn"
        @click.prevent="handleLogin"
      >
        确认
      </el-button>

      <router-link to="/login" class="toLogin">去登录</router-link>
    </el-form>

    <p class="copyright">© 2012-2021 Youzan.com. All Rights Reserved</p>
  </div>
</template>
<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, nextTick, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { updatePassword } from '@/apis/common'

// 路由实例
const router = useRouter()
const route = useRoute()
// 表单 refs
const loginFormRef = ref(null)
const oldPasswordInput = ref(null)
const newPasswordInput = ref(null)
const confirmPasswordInput = ref(null)

// 表单数据
const loginForm = reactive({
  password: '',
  newPassword: '',
  confirmPassword: ''
})

const username = computed(() => {
  return route.query.username
})

// 密码显隐控制
const passwordType = reactive({
  old: 'password',
  new: 'password',
  confirm: 'password'
})

// 校验提示
const capsTooltip = ref(false)
const loading = ref(false)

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

const validateConfirmPassword = (rule, value, callback) => {
  if (value !== loginForm.newPassword) {
    callback(new Error('两次输入的新密码不一致'))
  } else {
    callback()
  }
}

const loginRules = reactive({
  password: [{ required: true, message: '请输入旧密码', trigger: 'blur' }],
  newPassword: [
    { required: true, message: '请设置新密码', trigger: 'blur' },
    { validator: validatePassword, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认新密码', trigger: 'blur' },
    { validator: validateConfirmPassword, trigger: 'blur' }
  ]
})

// 检测大写锁定
const checkCapslock = (e) => {
  const { key } = e
  capsTooltip.value = key.length === 1 && key >= 'A' && key <= 'Z'
}

// 密码显示切换
const togglePasswordVisibility = (type) => {
  passwordType[type] = passwordType[type] === 'password' ? '' : 'password'
  nextTick(() => {
    const inputRef =
      type === 'old'
        ? oldPasswordInput.value
        : type === 'new'
          ? newPasswordInput.value
          : confirmPasswordInput.value
    inputRef?.focus()
  })
}

const toggleOldPasswordVisibility = () => togglePasswordVisibility('old')
const toggleNewPasswordVisibility = () => togglePasswordVisibility('new')
const toggleConfirmPasswordVisibility = () => togglePasswordVisibility('confirm')

// 提交处理
const handleLogin = async () => {
  if (!loginFormRef.value) return

  await loginFormRef.value.validate(async (valid) => {
    if (!valid) return

    loading.value = true
    try {
      const res = await updatePassword(loginForm)
      if (res.resCode === '200') {
        ElMessage.success('密码修改成功')
        router.push('/login')
      }
    } catch (err) {
      ElMessage.error('请求异常')
    } finally {
      loading.value = false
    }
  })
}

// 自动聚焦
onMounted(() => {
  nextTick(() => {
    oldPasswordInput.value?.focus()
  })
})
</script>

<style scoped lang="scss">
.forget_password {
  min-height: 100vh;
  width: 100%;
  background: url('../../assets/images/login_bg.png') no-repeat center/cover;
  overflow: hidden;
  position: relative;

  .logo {
    width: 104px;
    margin: 40px 0 0 40px;

    img {
      width: 100%;
    }
  }

  .login-form {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    width: 480px;
    max-width: 90%;
    padding: 60px;
    background: #fff;
    border-radius: 12px;
    box-shadow: 0 4px 37px rgba(208, 220, 240, 0.5);
  }

  .title-container {
    text-align: center;
    margin-bottom: 40px;

    .title {
      font-size: 32px;
      font-weight: 600;
      color: #333;
      letter-spacing: 6px;
      margin: 0;
    }

    .subtitle {
      line-height: 1.5;
      margin-top: 10px;
      color: #ff4949;
    }
  }

  .form-item-wrapper {
    position: relative;
    display: flex;
    align-items: center;
    width: 100%;

    .svg-container {
      width: 20px;
      margin-right: 10px;
      img {
        width: 100%;
        display: block;
      }
    }

    .el-input {
      flex: 1;
    }

    .show-pwd {
      position: absolute;
      right: 10px;
      top: 50%;
      transform: translateY(-50%);
      cursor: pointer;
      color: #999;
      user-select: none;
    }
  }

  .el-form-item {
    margin-bottom: 30px;
  }

  .submit-btn {
    width: 100%;
    margin: 40px 0 16px;
  }

  .toLogin {
    display: block;
    text-align: center;
    color: #4d88fe;
    font-size: 14px;
    margin-top: -3px;
  }

  .copyright {
    position: absolute;
    bottom: 20px;
    width: 100%;
    text-align: center;
    color: #999;
    font-size: 12px;
  }

  @media (max-width: 470px) {
    .login-form {
      padding: 30px 20px;
    }

    .title {
      font-size: 24px;
      letter-spacing: 4px;
    }

    .submit-btn {
      margin: 30px 0 12px;
    }
  }
}
</style>
