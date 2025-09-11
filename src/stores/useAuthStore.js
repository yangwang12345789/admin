import { defineStore } from 'pinia'
import { getToken, setToken, removeToken } from '@/utils/auth'
import { login as loginApi, logout as logoutApi, getInfo } from '@/apis/common'
import { ref } from 'vue'
import { ElMessageBox } from 'element-plus'

const useAuthStore = defineStore('auth', () => {
  const isLogin = ref(false)
  const isShowLoginConfirm = ref(false)
  const user = ref()
  const token = ref()
  const login = function ({ username, password }) {
    return loginApi({ username: username.trim(), password: password })
      .then(async (response) => {
        if (response.resCode === '200') {
          const { data } = response
          setToken(data.adminlogintoken)
          token.value = data.adminlogintoken

          if (response.data.passwordValidator === false) {
            router.push({
              path: '/resetPwd',
              query: {
                username: username.trim()
              }
            })
            return false
          }

          return true
        } else {
          return false
        }
      })
      .catch((err) => {
        return false
      })
  }
  const doLogOut = () => {
    const _token = getToken()
    logoutApi(_token).then((res) => {
      if (res.resCode === '200') {
        removeToken()
        localStorage.removeItem('_menu')
        isLogin.value = false
        user.value = null
        window.location.reload()
      }
    })
  }

  const logout = function () {
    ElMessageBox.confirm('确定注销并退出系统吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      doLogOut()
    })
  }

  // 获取用户信息
  const getInfoData = function () {
    const _token = getToken()

    return getInfo(_token).then((response) => {
      if (response.resCode !== '200') return
      const data = response.data
      data.avatar = 'https://cube.elemecdn.com/9/c2/f0ee8a3c7c9638a54940382568c9dpng.png'

      user.value = data
      isLogin.value = true

      return true
    })
  }

  const setIsShowLoginConfirm = (flag) => {
    isShowLoginConfirm.value = flag
  }
  return {
    isLogin,
    user,
    login,
    logout,
    doLogOut,
    getInfoData,
    token,
    isShowLoginConfirm,
    setIsShowLoginConfirm
  }
})

export default useAuthStore
