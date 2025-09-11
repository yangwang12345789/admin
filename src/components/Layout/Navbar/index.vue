<script setup>
import Hamburger from '@components/Hamburger/index.vue'
import Message from '@components/Layout/Message/index.vue'
import useHamburger from '@/stores/useHamburger'
import Screenfull from '@components/Screenfull/index.vue'
import Dropdown from '@components/Layout/Dropdown/index.vue'
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import myRouter from '@/router'
import useAuthStore from '@/stores/useAuthStore'
const userStore = useAuthStore()

const route = useRoute()
const hamburgerStore = useHamburger()
const name = computed(() => userStore.user?.showname)
const levelList = computed(() => {
  const current = route
  let match = route.matched
  if (current.path === '/dashboard') {
    return [...match]
  }
  match = [{ path: '/dashboard', meta: { title: '首页' } }]
    .concat(match)
    .filter((item) => item.meta?.title)

  return [...match]
})

const handleLink = (item) => {
  const { redirect, path } = item
  if (redirect) {
    myRouter.push(redirect)
    return
  }
  myRouter.push('/dashboard')
}
</script>

<template>
  <div class="navbar">
    <div class="left">
      <hamburger
        id="hamburger-container"
        :is-active="!hamburgerStore.isCollapse"
        class="hamburger-container"
        @toggleClick="hamburgerStore.toggleHamburger"
      />
      <el-breadcrumb separator="/">
        <transition-group name="breadcrumb">
          <template v-if="route?.fullPath === '/dashboard'">
            <el-breadcrumb-item>首页</el-breadcrumb-item>
          </template>
          <el-breadcrumb-item v-else v-for="item in levelList" :key="item.path">
            <a v-if="item.path === '/dashboard'" @click.prevent="handleLink(item)">{{
              item.meta?.title
            }}</a>
            <span v-else class="no-redirect">{{ item.meta?.title }}</span>
          </el-breadcrumb-item>
        </transition-group>
      </el-breadcrumb>
    </div>

    <div class="right-menu">
      <Message />
      <div class="right-menu-item right-menu-notice hover-effect">
        <span>{{ name }}</span>
      </div>

      <Screenfull class="right-menu-item hover-effect" />

      <Dropdown />
    </div>
  </div>
</template>

<style lang="scss">
.navbar {
  height: 50px;
  overflow: hidden;
  position: relative;
  background: #fff;
  box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
  // border-bottom: solid 1px #f1f1f1;
  display: flex;
  align-items: center;
  width: 100%;
  justify-content: space-between;

  .left {
    display: flex;
    align-items: center;
    .hamburger-container {
      line-height: 46px;
      height: 100%;
      float: left;
      cursor: pointer;
      transition: background 0.3s;
      -webkit-tap-highlight-color: transparent;

      &:hover {
        background: rgba(0, 0, 0, 0.025);
      }
    }
  }
  .right-menu {
    display: flex;
    align-items: center;
    &:focus {
      outline: none;
    }
    .right-menu-item {
      display: inline-block;
      padding: 0 8px;
      height: 100%;
      font-size: 18px;
      color: #5a5e66;
      vertical-align: text-bottom;

      &.hover-effect {
        cursor: pointer;
        transition: background 0.3s;

        &:hover {
          background: rgba(0, 0, 0, 0.025);
        }
      }
    }
    .name {
      color: rgb(77, 136, 254);
      font-size: 16px;
    }
  }
}
</style>
