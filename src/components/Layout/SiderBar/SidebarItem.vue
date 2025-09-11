<script setup>
import { isExternal } from '@utils/validate'
import { ref } from 'vue'
import path from 'path-browserify'
import router from '@/router'
import SvgIcon from '@/components/SvgIcon/index.vue'
import useTagsViewStore from '@/stores/useTagsView'
import { isEmpty } from 'lodash'
const tagsViewStore = useTagsViewStore()

const props = defineProps({
  item: {
    type: Object,
    required: true
  },
  isNest: {
    type: Boolean,
    default: false
  },
  basePath: {
    type: String,
    default: ''
  }
})
const onlyOneChild = ref({})

const hasOneShowingChild = (children = [], parent) => {
  const showingChildren = children.filter((item) => {
    if (item.hidden === 1) {
      return false
    } else {
      onlyOneChild.value = item
      return true
    }
  })

  if (showingChildren.length === 1) {
    return true
  }
  if (showingChildren.length === 0) {
    onlyOneChild.value = { ...parent, path: '', noShowingChildren: true }
    return true
  }

  return false
}
const resolvePath = (routePath) => {
  if (isExternal(routePath)) {
    return routePath
  }
  if (isExternal(props.basePath)) {
    return basePath
  }
  if (props.basePath === '/') {
    return props.basePath + routePath
  }

  return path.resolve(props.basePath, routePath)
}

const onClickMenuItem = (path, item) => {
  if (tagsViewStore.cachedViews.includes(item?.name)) {
    router.push({ path, query: { cache: true } })
    return
  }
  router.push({ path })
}
</script>

<template>
  <div v-if="item.hidden === 0">
    <template
      v-if="
        hasOneShowingChild(item.children, item) &&
        (isEmpty(onlyOneChild.children) || onlyOneChild.noShowingChildren) &&
        !item.alwaysShow
      "
    >
      <el-menu-item
        @click="onClickMenuItem(resolvePath(onlyOneChild.path), onlyOneChild)"
        :index="resolvePath(onlyOneChild.path)"
        :class="{ 'submenu-title-noDropdown': !isNest }"
      >
        <SvgIcon :iconClass="onlyOneChild.meta?.icon || (item.meta && item?.meta.icon)" />
        <template #title>{{ onlyOneChild.meta?.title }}</template>
      </el-menu-item>
    </template>

    <el-sub-menu
      v-else
      ref="subMenu"
      :index="resolvePath(item.path)"
      popper-append-to-body
      class="custom-sub-menu"
    >
      <template #title>
        <SvgIcon :iconClass="item.meta && item.meta.icon" />
        <span>{{ item.meta?.title }}</span>
      </template>
      <template v-if="item.children">
        <sidebar-item
          v-for="child in item.children"
          :key="child.menuId"
          :is-nest="true"
          :item="child"
          :base-path="resolvePath(child.path)"
          class="custom-nest-menu"
        />
      </template>
    </el-sub-menu>
  </div>
</template>

<style lang="scss">
.custom-nest-menu .el-menu-item,
.custom-sub-menu .el-sub-menu__title,
.submenu-title-noDropdown,
.custom-sub-menu {
  color: #bfcbd9;
  &.is-active {
    .el-sub-menu__title {
      color: #409eff;
    }
    color: #409eff;
  }
  .el-menu {
    background-color: transparent;
  }
}
</style>
