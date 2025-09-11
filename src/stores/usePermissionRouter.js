import { ref } from 'vue'
import { defineStore } from 'pinia'
import { isJSON } from '@utils/permission'
import { staticRouters } from '@/router'

const usePermissionRouter = defineStore('permissionRouter', () => {
  const permissionRoutes = ref([])
  const loading = ref()

  const generateRoutes = () => {
    // 向后端请求路由数据
    loading.value = true
    let menuStorageData = isJSON(localStorage.getItem('_menu'))
      ? JSON.parse(localStorage.getItem('_menu'))
      : []

    // let menuStorageData = nav.data
    const accessedRoutes = menuStorageData
      ? menuStorageData.filter((route) => route.hidden === 0 && !!route.children)
      : []

    const allRouters = staticRouters.concat(accessedRoutes) || []

    permissionRoutes.value = allRouters
    loading.value = false
  }

  return { permissionRoutes, generateRoutes, loading }
})

export default usePermissionRouter
