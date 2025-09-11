import { createRouter, createWebHistory, createWebHashHistory } from 'vue-router'
import Layout from '@components/Layout/index.vue'

export const staticRouters = [
  {
    path: '/404',
    name: '404',
    component: () => import('@/views/error-page/404.vue'),
    hidden: 1
  },
  {
    path: '/login',
    component: () => import('@views/login/index.vue'),
    hidden: 1,
    name: 'Login'
  },
  {
    path: '/resetPwd',
    name: 'ResetPwd',
    component: () => import('@views/login/ResetPwd.vue'),
    hidden: true
  },
  {
    path: '/components',
    component: () => import('@views/examples/index.vue'),
    hidden: 1,
    name: 'Csomponents'
  },
  {
    path: '/redirect',
    component: Layout,
    hidden: 1,
    name: 'Redirect',
    children: [
      {
        path: '/redirect/:path(.*)',
        component: () => import('@views/redirect/index.vue'),
        name: 'RedirectPath'
      }
    ]
  },
  {
    path: '/',
    component: Layout,
    hidden: 0,
    name: 'home',
    redirect: '/dashboard',
    children: [
      {
        path: 'dashboard',
        component: () => import('@views/dashboard/index.vue'),
        name: 'Dashboard',
        meta: {
          title: '首页',
          icon: 'dashboard',
          affix: true
        }
      }
    ]
  },

  {
    path: '/news',
    component: Layout,
    redirect: '/profile/news',
    hidden: 1,
    children: [
      {
        path: 'news',
        component: () => import('@/views/system/user/profile/news.vue'),
        name: 'News',
        meta: { title: '消息通知', noCache: true }
      },
      {
        path: 'newsDetail',
        component: () => import('@/views/system/user/profile/newsDetail.vue'),
        name: 'NewsDetail',
        meta: { title: '消息通知详情', noCache: true }
      }
    ]
  },
  {
    path: '/401',
    component: () => import('@views/error-page/401.vue'),
    hidden: 1,
    name: 'Forbidden'
  }
]

const router = createRouter({
  // history: createWebHistory(import.meta.env.BASE_URL),
  history: createWebHashHistory(), // hash
  routes: staticRouters
})

export default router
