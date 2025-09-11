<script setup>
import usePermissionRouter from '@stores/usePermissionRouter'
import SidebarItem from './SidebarItem.vue'
import Logo from './Logo.vue'
import { computed } from 'vue'
import defaultSettings from '@/settings'
import { useRouter } from 'vue-router'
import useHamburger from '@/stores/useHamburger'
const hamburgerStore = useHamburger()

const router = useRouter()

const permissionStore = usePermissionRouter()

const handleClose = (key, keyPath) => {
  // console.log(key, keyPath)
}
const showLogo = computed(() => defaultSettings.sidebarLogo)

const activeMenu = computed(() => {
  if (router.currentRoute.value.meta.activeMenu) {
    return router.currentRoute.value.meta.activeMenu
  }
  return router.currentRoute.value.path
})
</script>
<template>
  <div :class="{ 'has-logo': showLogo }">
    <Logo v-if="showLogo" :collapse="hamburgerStore.isCollapse" />
    <el-scrollbar wrap-class="scrollbar-wrapper">
      <el-menu
        :unique-opened="true"
        :default-active="activeMenu"
        :collapse="hamburgerStore.isCollapse"
        @open="hamburgerStore.isCollapse"
        @close="handleClose"
        mode="vertical"
        class="custom-menu"
      >
        <sidebar-item
          v-for="route in permissionStore.permissionRoutes"
          :key="route.menuId"
          :item="route"
          :base-path="route.path"
        />
      </el-menu>
    </el-scrollbar>
  </div>
</template>
<style lang="scss" scoped>
.custom-menu {
  background-color: #353945;
}
</style>
