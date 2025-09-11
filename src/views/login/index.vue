<template>
  <div class="login_wrap">
    <div class="login-container">
      <h1 class="logo">
        <router-link to="/dashboard"><img src="@/assets/images/logo.png" /></router-link>
      </h1>
      <div class="login_left">
        <img src="@/assets/images/login_left_bg.png" />
      </div>
      <el-form
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="login-form"
        autocomplete="on"
        label-position="left"
      >
        <div class="title-container">
          <h3 class="title">后台管理登录</h3>
        </div>

        <el-form-item prop="username">
          <Input
            ref="usernameRef"
            v-model="loginForm.username"
            placeholder="请输入用户名"
            name="username"
            link
            type="primary"
            tabindex="1"
          >
            <template #prefix>
              <span class="svg-container">
                <img src="@/assets/images/login_user_icon.png" />
              </span>
            </template>
          </Input>
        </el-form-item>

        <el-form-item prop="password">
          <Input
            ref="passwordRef"
            v-model="loginForm.password"
            placeholder="请输入密码"
            name="password"
            tabindex="2"
            :type="!isShowEye ? 'password' : 'text'"
            autocomplete="on"
            @keyup.enter="login"
          >
            <template #prefix>
              <span class="svg-container">
                <img src="@/assets/images/login_pwd_icon.png" />
              </span>
            </template>
            <template #suffix>
              <span class="show-pwd" @click="showPwd">
                <svg-icon :icon-class="!isShowEye ? 'eye' : 'eye-open'" />
              </span>
            </template>
          </Input>
        </el-form-item>

        <el-button :loading="loading" type="primary" class="submit-btn" size="large" @click="login"
          >登录</el-button
        >
      </el-form>
    </div>
    <div class="bottom_wrap">
      <div class="bottom">
        <span />
        <p>唯实有爱 不负所托</p>
        <span />
      </div>
      <p class="copyright">
        ©甲礼（上海）电子商务有限公司版权所有
        <a href="http://beian.miit.gov.cn">沪ICP备15008894号-2</a>
      </p>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { ref, nextTick, onMounted, reactive } from 'vue'
import useAuthStore from '@/stores/useAuthStore'
import { ElMessage } from 'element-plus'

const router = useRouter()
const authStore = useAuthStore()
const loading = ref(false)
const isShowEye = ref(false)
const loginForm = reactive({
  username: '',
  password: ''
})
const loginFormRef = ref()
const usernameRef = ref()
const passwordRef = ref(null)

const loginRules = {
  username: [{ required: true, trigger: 'blur', message: '请输入用户名' }],
  password: [{ required: true, trigger: 'blur', message: '请输入密码' }]
}
const login = () => {
  loading.value = true
  authStore.login(loginForm).then(async (isSuccess) => {
    loading.value = false
    if (isSuccess) {
      await router.push({
        path: '/'
      })
      ElMessage.success('登录成功')
    }
  })
}

const showPwd = () => {
  isShowEye.value = !isShowEye.value

  nextTick(() => {
    passwordRef.value.focus()
  })
}

onMounted(() => {
  usernameRef?.value?.focus()
})
</script>

<style lang="scss">
/* 修复input 背景不协调 和光标变色 */
/* Detail see https://github.com/PanJiaChen/vue-element-admin/pull/927 */

$bg: #283443;
$light_gray: #fff;
$cursor: #fff;

@supports (-webkit-mask: none) and (not (cater-color: $cursor)) {
  .login-container .el-input input {
    color: $cursor;
    padding: 0 0 0 15px !important;
  }
}

/* reset element-ui css */
.login-container {
  .el-input {
    display: inline-block;
    input {
      background: transparent;
      border: 0px;
      -webkit-appearance: none;
      border-radius: 0px;
      padding: 8px 5px 12px 15px;
      color: #666;
      caret-color: #666;

      &:-webkit-autofill {
        box-shadow: 0 0 0px 1000px $light_gray inset !important;
        -webkit-text-fill-color: #666 !important;
      }
    }
  }

  .login-form {
    .el-button--primary {
      background-color: #b4a18c;
      border-color: #b4a18c;
    }
  }
  .el-form-item.is-error .el-input__wrapper,
  .el-form-item.is-error .el-input__wrapper:hover,
  .el-form-item.is-error .el-input__wrapper:focus,
  .el-form-item.is-error .el-input__wrapper.is-focus,
  .el-form-item.is-error .el-textarea__inner,
  .el-form-item.is-error .el-textarea__inner:hover,
  .el-form-item.is-error .el-textarea__inner:focus,
  .el-form-item.is-error .el-textarea__inner.is-focus,
  .el-form-item.is-error .el-select__wrapper,
  .el-form-item.is-error .el-select__wrapper:hover,
  .el-form-item.is-error .el-select__wrapper:focus,
  .el-form-item.is-error .el-select__wrapper.is-focus {
    box-shadow: none;
  }
  .el-input__wrapper {
    padding: 0;
  }

  .el-form-item.is-error .el-input__suffix {
    color: #f56c6c; /* 错误图标颜色 */
  }
  .el-form-item {
    height: 44px;
    border-radius: 4px;
    border: 1px solid #cccccc;
    background: #fff;
    color: #666;
    margin-right: 0 !important;
    .el-input__wrapper {
      width: 100%;
      box-shadow: none;
    }
  }

  .verify-bar-area {
    width: 100% !important;
    .verify-move-block {
      &:hover {
        // background: #4D88FE!important;
      }
    }
  }
}
</style>

<style lang="scss" scoped>
$bg: #2d3a4b;
$dark_gray: #889aa4;
$light_gray: #333333;
.login_wrap {
  width: 100%;
  height: 100%;
}

.login-container {
  min-height: 92%;
  width: 100%;
  background: #f7f2eb;
  display: flex;
  justify-content: center;
  .login_left {
    width: 560px;
    margin-top: 90px;
    margin-bottom: 100px;
    img {
      display: block;
      width: 100%;
    }
  }
  .logo {
    position: absolute;
    top: 40px;
    left: 40px;
    width: 104px;
    img {
      width: 100%;
    }
  }

  .login-form {
    margin-top: 160px;
    margin-left: 20vw;
    margin-bottom: 100px;
    width: 480px;
    height: 530px;
    max-width: 100%;
    padding: 100px 60px 52px;
    background: #fff;
    // box-shadow: 0px 4px 37px 0px #D0DCF0;
    border-radius: 8px;
    box-sizing: border-box;
  }

  .svg-container {
    margin: 6px 0 0 16px;
    vertical-align: middle;
    width: 20px;
    display: inline-block;
    line-height: 36px;
    img {
      width: 100%;
    }
  }

  .title-container {
    position: relative;

    .title {
      font-size: 36px;
      font-weight: 600;
      line-height: 36px;
      letter-spacing: 12px;
      color: $light_gray;
      margin: 0px auto 60px auto;
      text-align: center;
    }
  }

  .show-pwd {
    position: absolute;
    right: 10px;
    top: 6px;
    font-size: 16px;
    color: $dark_gray;
    cursor: pointer;
    user-select: none;
  }

  .thirdparty-button {
    position: absolute;
    right: 0;
    bottom: 6px;
  }

  @media only screen and (max-width: 470px) {
    .thirdparty-button {
      display: none;
    }
  }
}
.bottom_wrap {
  background: #f7f2eb;
  .bottom {
    line-height: 18px;
    text-align: center;
    margin-bottom: 20px;
    span {
      display: inline-block;
      width: 180px;
      height: 2px;
      background: linear-gradient(243deg, #f6eee3 0%, #9e856a 100%);
      opacity: 0.87;
      vertical-align: middle;
      margin: 0 20px;
      &:first-child {
        transform: rotate(180deg);
      }
    }
    p {
      display: inline-block;
      color: #9e856a;
      letter-spacing: 3px;
      font-size: 18px;
      font-weight: 500;
    }
  }
  .copyright {
    width: 100%;
    font-weight: 400;
    color: #9e856a;
    font-size: 12px;
    text-align: center;
    line-height: 20px;
    padding-bottom: 10px;
    a {
      //display: block;
      font-size: 12px;
      margin-left: 20px;
    }
  }
}

.submit-btn {
  width: 100%;
  margin-bottom: 16px;
  margin-top: 44px;
}
</style>
