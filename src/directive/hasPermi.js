/**
 * 操作权限处理
 * Copyright (c) 2019 platform
 */

import useAuthStore from '@/stores/useAuthStore'

export default {
  mounted(el, binding) {
    const userStore = useAuthStore()
    const { value } = binding
    const permissions = userStore.user?.perms || []
    console.log('指令')

    if (value === true) return
    if (value && Array.isArray(value)) {
      const hasPermissions = permissions.some((permission) => value.includes(permission))
      // const hasPermissions = false
      if (!hasPermissions) {
        el.parentNode && el.parentNode.removeChild(el)
      }
    } else {
      throw new Error(`请设置操作权限标签值`)
    }
  }
}
