<template>
  <el-config-provider :locale="zhCn">
    <router-view></router-view>
  </el-config-provider>
</template>

<script setup>
import useAuthStore from '@stores/useAuthStore'
import { getToken } from '@utils/auth'
import router from '@/router'
import { onMounted } from 'vue'
// 配置element中文
import zhCn from 'element-plus/es/locale/lang/zh-cn'

const { token } = useAuthStore()

// onMounted(() => {
//   // 浏览器打开新的tab页，登录其他用户，当前用户强制退出
//   document.addEventListener('visibilitychange', function () {
//     console.log(1111, token)
//     if (token?.value != getToken()) {
//       debugger
//       router.push({ path: '/dashboard' })
//       window.location.reload()
//     }
//   })
// })
</script>
