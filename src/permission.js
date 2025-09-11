import nProgress from 'nprogress'
import getPageTitle from '@/utils/get-page-title'
import { getToken } from '@/utils/auth' // get token from cookie
import { getRouters } from '@/apis/system/menu'
import { compilerMenu } from '@utils/permission'
import usePermissionRouter from '@/stores/usePermissionRouter'
import router from '@/router'
import useAuthStore from '@/stores/useAuthStore'
import { traverseTreeMenu } from '@/utils'

nProgress.configure({ showSpinner: false })

const whiteList = ['/login', '/resetPwd', '/auth-redirect'] // no redirect whitelist

export const addRouter = async () => {
  let token = getToken()
  if (!token) return

  return getRouters().then(({ data: menuData }) => {
    const _menuData = traverseTreeMenu(menuData, (node) => ({
      meta: {
        title: node.title,
        icon: node.icon
      }
    }))
    console.log('开始注入路由 menuData', _menuData)

    if (Array.isArray(_menuData)) {
      localStorage.setItem('_menu', JSON.stringify(_menuData))
    }
    // 开始注入路由
    return compilerMenu(_menuData)
  })
}

router.beforeEach(async (to, from) => {
  document.title = getPageTitle(to.meta.title)

  nProgress.start()
  const hasToken = getToken()

  // console.log('route', to, from.name)
  if (!to?.name || !router.hasRoute(to.name)) {
    nProgress.done()
    return { path: '/404' }
  }
  if (hasToken) {
    if (to.path === '/login') {
      // 如果已登录，请重定向到主页
      return { path: '/' }
    } else {
      try {
        const permissionStore = usePermissionRouter()
        const userStore = useAuthStore()
        if (!userStore.isLogin) {
          await userStore.getInfoData()
        }
        // console.log('permissionStore.permissionRoutes', permissionStore.permissionRoutes)
        if (permissionStore.permissionRoutes.length === 0) {
          if (from.name === 'Login') {
            await addRouter()
          }
          await permissionStore.generateRoutes()
          return { ...to, replace: true } // // 这里相当于push到一个页面 不在进入路由拦截
        } else {
          return true
        }
      } catch (error) {
        console.log('>>>>> error', error)
      }
    }
  } else {
    if (whiteList.indexOf(to.path) !== -1) {
      return true
    } else {
      return { path: `/login?redirect=${to.path}` }
    }
  }

  return true
})

router.afterEach(() => {
  nProgress.done()
  return true
})
