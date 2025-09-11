<script setup>
import { computed } from 'vue'
import defaultSettings from '@/settings'
import SiderBar from '@components/Layout/SiderBar/index.vue'
import Navbar from './Navbar/index.vue'
import TagsView from './TagsView/index.vue'
import HorizontalLayout from './LayoutHorizontal/index.vue'
import useHamburger from '@/stores/useHamburger'
const hamburgerStore = useHamburger()
import useTagsView from '@/stores/useTagsView'
const tagsViewStore = useTagsView()
const isReload = computed(() => tagsViewStore.isReload)
console.log('tagsViewStore.cachedViews', tagsViewStore.cachedViews)
</script>

<template>
  <div
    :class="{
      hideSidebar: hamburgerStore.isCollapse,
      layout: true,
      hasTagsView: defaultSettings.tagsView,
      isHorizontal: defaultSettings.mode === 'horizontal',
      isVertical: defaultSettings.mode === 'vertical'
    }"
  >
    <template v-if="defaultSettings.mode === 'vertical'">
      <SiderBar class="sidebar-container" />
      <div class="right-content">
        <div :class="{ 'fixed-header': defaultSettings.fixedHeader }">
          <Navbar />
          <template v-if="defaultSettings.tagsView">
            <TagsView />
          </template>
        </div>
        <div class="app-main">
          <router-view v-slot="{ Component }">
            <keep-alive :include="tagsViewStore.cachedViews">
              <component :is="Component" />
            </keep-alive>
          </router-view>
        </div>
      </div>
    </template>
    <HorizontalLayout v-else />
  </div>
</template>

<style lang="scss">
$sideBarWidth: 210px;
$minSideBarWidth: 54px;
.layout {
  height: 100%;
  width: 100%;
  .sidebar-container {
    position: fixed;
    font-size: 0px;
    top: 0;
    bottom: 0;
    left: 0;
    z-index: 1001;
    overflow: hidden;
  }
  &.hideSidebar {
    .right-content {
      margin-left: $minSideBarWidth;
    }
  }
  .right-content {
    margin-left: $sideBarWidth;
    min-height: 100%;
  }
}
.fixed-header {
  position: fixed;
  top: 0;
  right: 0;
  z-index: 9;
  transition: width 0.28s;
  width: 100%;
}
.isVertical {
  .fixed-header {
    width: calc(100% - $sideBarWidth);
  }
}
.isHorizontal {
  .tags-view-container {
    height: 40px;
    padding-left: 25px;
    .tags-view-wrapper .tags-view-item {
      margin-top: 7px;
    }
  }
}
.hideSidebar.isVertical .fixed-header {
  width: calc(100% - $minSideBarWidth);
}

.isVertical .fixed-header + .app-main {
  padding-top: 50px;
}

.hasTagsView.isVertical {
  .app-main {
    height: calc(100vh);
    // min-height: calc(100vh);
    box-sizing: border-box;
  }

  .fixed-header + .app-main {
    padding-top: 84px;
  }
}
</style>
