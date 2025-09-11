<template>
  <div class="header-inner">
    <Logo />
    <div class="center">
      <el-menu
        mode="horizontal"
        :default-active="activeMenu"
        :collapse-transition="false"
        class="menu-horizontal"
      >
        <sidebar-item
          v-for="route in store.permissionRoutes"
          :key="route.menuId"
          :item="route"
          :base-path="route.path"
        />
        <Message />
      </el-menu>
    </div>
    <PersonalNav />
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import usePermissionRouter from '@stores/usePermissionRouter'
import SidebarItem from '@components/Layout/SiderBar/SidebarItem.vue'
import PersonalNav from '../PersonalNav/index.vue'
import { computed } from 'vue'
import Logo from '@components/Layout/Logo.vue'
import Message from '@components/Layout/Message/index.vue'
const store = usePermissionRouter()
const route = useRoute()

const activeMenu = computed(() => {
  if (route.meta.activeMenu) {
    return route.meta.activeMenu
  }
  return route.path
})
</script>

<style lang="scss">
$menuBg: #cba058;

.header-inner {
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  background-color: $menuBg;

  .center {
    --el-menu-item-font-size: 16px;
    flex: 1;
    .message-box {
      color: #ffffff;
      padding: 0 20px;
    }

    .menu-horizontal {
      height: 64px;
      display: flex;
      justify-content: center;
      align-items: center;
      --el-menu-item-height: 64px;
      .el-sub-menu__title > .svg-icon,
      .submenu-title-noDropdown > .svg-icon {
        display: inline-block;
        margin-right: 8px;
      }
    }
  }
}
</style>
