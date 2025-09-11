<template>
  <div id="tags-view-container" class="tags-view-container">
    <scroll-pane ref="scrollPaneRef" class="tags-view-wrapper">
      <router-link
        v-for="tag in visitedViews"
        ref="tagsRef"
        :key="tag.path"
        :class="[isActive(tag) ? 'active' : '', isTagsView(tag) ? 'isTagsView' : '']"
        :to="{ path: tag.path, query: getQueryParams(tag), fullPath: tag.fullPath }"
        class="tags-view-item"
        @click.middle="!isAffix(tag) ? closeSelectedTag(tag) : ''"
        @contextmenu.prevent="openMenu($event, tag)"
      >
        <span>
          {{ tag.title }}
          <el-icon
            v-if="!isAffix(tag)"
            class="el-icon-close"
            @click.prevent.stop="closeSelectedTag(tag)"
            ><Close
          /></el-icon>
        </span>
      </router-link>
    </scroll-pane>
    <ul
      v-show="contextMenu.visible"
      :style="{ left: contextMenu.left + 'px', top: contextMenu.top + 'px' }"
      class="contextmenu"
    >
      <li @click="refreshSelectedTag">刷新</li>
      <li v-if="!isAffix(selectedTag)" @click="closeCurrentTab">关闭当前</li>
      <li @click="closeOthersTags">关闭其他</li>
      <li @click="closeAllTags">关闭所有</li>
    </ul>
  </div>
</template>

<script setup>
import { computed, onMounted, ref, nextTick, watch } from 'vue'
import ScrollPane from './ScrollPane.vue'
import path from 'path-browserify'
import { useRouter } from 'vue-router'
import { Close } from '@element-plus/icons-vue'
import useTagsViewStore from '@/stores/useTagsView'
import useHamburger from '@/stores/useHamburger'
const hamburgerStore = useHamburger()
const router = useRouter()
const routes = router.getRoutes()
const tagsRef = ref()
const tagsViewStore = useTagsViewStore()
const affixTags = ref([])
const scrollPaneRef = ref()
const visitedViews = computed(() => {
  let _index = -1
  let _visitedView = tagsViewStore.visitedViews.filter(
    (tag) => tag.path.indexOf('/redirect/') === -1
  )
  const _filter = _visitedView.find((item, index) => {
    if (item?.title === '首页') {
      _index = index
      return true
    }
  })

  if (_index > -1) {
    _visitedView.splice(_index, 1)
    _visitedView.unshift(_filter)
  }
  return [..._visitedView]
})
const getQueryParams = (tag) => {
  return { ...tag.query, cache: true }
}
const isActive = (route) => {
  return route.path === router.currentRoute.value.path
}
const isAffix = (tag) => {
  return tag.meta && tag.meta.affix
}
const isTagsView = (tag) => {
  return tag.meta && tag.meta.isTagsView
}
const filterAffixTags = (routes, basePath = '/') => {
  let tags = []

  routes.forEach((route) => {
    if (route.meta && route.meta.affix) {
      const tagPath = path.resolve(basePath, route.path)
      tags.push({
        fullPath: tagPath,
        path: tagPath,
        name: route.name,
        meta: { ...route.meta }
      })
    }
    if (route.children) {
      const tempTags = filterAffixTags(route.children, route.path)
      if (tempTags.length >= 1) {
        tags = [...tags, ...tempTags]
      }
    }
  })

  return tags
}

const initTags = () => {
  const _affixTags = (affixTags.value = filterAffixTags(routes))
  for (const tag of _affixTags) {
    if (tag.name) {
      tagsViewStore.addVisitedView(tag)
    }
  }
}

const contextMenu = ref({
  visible: false,
  top: 0,
  left: 0
})
const selectedTag = ref({})
const openMenu = (e, tag) => {
  const el = e.target
  const offsetLeft = el.getBoundingClientRect().left

  contextMenu.value = {
    visible: true,
    top: e.clientY + 20,
    left: hamburgerStore.isCollapse ? offsetLeft : offsetLeft - 210 + 15
  }
  selectedTag.value = tag
}
const addTags = () => {
  const { name } = router.currentRoute.value
  if (name) {
    tagsViewStore.addView(router.currentRoute.value)
  }
  return false
}

const moveToCurrentTag = () => {
  const tags = tagsRef.value || []
  nextTick(() => {
    for (const tag of tags) {
      if (tag.to.path === router.currentRoute.value.path) {
        scrollPaneRef.value.moveToTarget(tag)
        if (tag.to.fullPath !== router.currentRoute.value.fullPath) {
          tagsViewStore.updateVisitedView(router.currentRoute.value)
        }
        break
      }
    }
  })
}
const closeMenu = () => {
  contextMenu.value = {
    ...contextMenu.value,
    visible: false
  }
}

const closeSelectedTag = (view) => {
  tagsViewStore.delView(view)
  if (isActive(view)) {
    toLastView(view)
  }
}

const toLastView = (view) => {
  const latestView = tagsViewStore.visitedViews.slice(-1)[0]

  if (latestView) {
    router.push({
      path: latestView.fullPath,
      query: latestView.query
    })
  } else {
    if (view.name === 'Dashboard') {
      router.replace({ path: '/redirect' + view.fullPath })
    } else {
      router.push({
        path: '/'
      })
    }
  }
}

const goHome = () => {
  router.push({ path: '/dashboard' })
}
// 关闭所有
const closeAllTags = () => {
  tagsViewStore.delAllViews()
  goHome()
}

// 关闭当前
const closeCurrentTab = () => {
  tagsViewStore.delView(selectedTag.value)
  nextTick(() => {
    toLastView(selectedTag.value)
  })
}

// 关闭其他
const closeOthersTags = () => {
  router.push(selectedTag.value)
  tagsViewStore.delOtherViews(selectedTag.value?.path)
  nextTick(() => {
    moveToCurrentTag()
  })
}
// 刷新
const refreshSelectedTag = () => {
  tagsViewStore.delCachedView(selectedTag.value)

  nextTick(() => {
    router.replace({
      path: '/redirect' + selectedTag.value?.fullPath,
      query: selectedTag.value?.query
    })
  })
}

watch(
  () => router.currentRoute.value,
  () => {
    addTags()
    moveToCurrentTag()
  },
  { immediate: true, deep: true }
)

watch(
  () => contextMenu.value.visible,
  (value) => {
    if (value) {
      document.body.addEventListener('click', closeMenu)
    } else {
      document.body.removeEventListener('click', closeMenu)
    }
  }
)

onMounted(() => {
  initTags()
  addTags()
})
</script>

<style lang="scss" scoped>
.tags-view-container {
  height: 34px;
  width: 100%;
  background: #fff;
  // border-bottom: 1px solid #d8dce5;
  box-shadow:
    0 1px 3px 0 rgba(0, 0, 0, 0.12),
    0 0 3px 0 rgba(0, 0, 0, 0.04);
  box-sizing: border-box;
  .tags-view-wrapper {
    .tags-view-item {
      display: inline-block;
      position: relative;
      cursor: pointer;
      height: 26px;
      line-height: 26px;
      border: 1px solid #d8dce5;
      color: #495060;
      background: #fff;
      padding: 0 8px;
      font-size: 12px;
      margin-left: 5px;
      margin-top: 4px;

      &:first-of-type {
        margin-left: 15px;
      }
      &:last-of-type {
        margin-right: 15px;
      }
      &.active {
        background-color: #42b983;
        color: #fff;
        border-color: #42b983;
        &::before {
          content: '';
          background: #fff;
          display: inline-block;
          width: 8px;
          height: 8px;
          border-radius: 50%;
          position: relative;
          margin-right: 2px;
        }
      }
      &.isTagsView {
        display: none;
      }
    }
  }
  .contextmenu {
    margin: 0;
    background: #fff;
    z-index: 3000;
    position: absolute;
    list-style-type: none;
    padding: 5px 0;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 400;
    color: #333;
    box-shadow: 2px 2px 3px 0 rgba(0, 0, 0, 0.3);
    li {
      margin: 0;
      padding: 7px 16px;
      cursor: pointer;
      &:hover {
        background: #eee;
      }
    }
  }
}
</style>

<style lang="scss">
//reset element css of el-icon-close
.tags-view-wrapper {
  .tags-view-item {
    .el-icon-close {
      width: 16px;
      height: 16px;
      border-radius: 50%;
      text-align: center;
      transition: all 0.3s cubic-bezier(0.645, 0.045, 0.355, 1);
      transform-origin: 100% 50%;
      transform: translateY(2px);
      &:before {
        transform: scale(0.6);
        display: inline-block;
      }
      &:hover {
        background-color: #b4bccc;
        color: #fff;
      }
    }
  }
}
</style>
