import Layout from '@components/Layout/index.vue'
import router from '@/router'
import { defineAsyncComponent } from 'vue'

let Module = import.meta.glob('@/views/**/*.vue')

export const loadView = (view) => {
  // 路由懒加载
  return defineAsyncComponent(() => import(`@views/${view}.vue`))
}

//懒加载组件
function loadComponent(url) {
  let path = Module[`/src/views/${url}.vue`]
  return path
}

//解析菜单
export const compilerMenu = (arr, route) => {
  if (!arr.length) {
    return
  }
  arr.forEach((item) => {
    //定义对象
    let rts = {
      name: item.name,
      path: item.path,
      meta: item.meta,
      component: item.component === 'Layout' ? Layout : loadComponent(item.component)
    }

    //如果存在子集进行递归解析
    if (item.children && item.children.length > 0) {
      router.addRoute(rts)
      compilerMenu(item.children, item)
    } else {
      if (route) {
        router.addRoute(route?.name, rts)
      }
    }
  })
}

/**
 * 判断是否为JSON数据
 */
export const isJSON = (str) => {
  try {
    JSON.parse(str)
    return true
  } catch (e) {
    return false
  }
}
