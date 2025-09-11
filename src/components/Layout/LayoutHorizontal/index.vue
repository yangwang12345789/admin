<script setup>
import HeaderHorizontal from './HeaderHorizontal/index.vue'
import TagsView from '@components/Layout/TagsView/index.vue'
import defaultSettings from '@/settings'
import useTagsView from '@/stores/useTagsView'
const tagsViewStore = useTagsView()
</script>
<template>
  <div class="content">
    <div
      :class="{
        'fixed-header': defaultSettings.fixedHeader
      }"
    >
      <HeaderHorizontal />
      <template v-if="defaultSettings.tagsView">
        <TagsView />
      </template>
    </div>
    <div class="app-main">
      <router-view v-slot="{ Component, route }">
        <transition name="fade-transform" mode="out-in">
          <keep-alive :include="tagsViewStore.cachedViews">
            <component :is="Component" />
          </keep-alive>
        </transition>
      </router-view>
    </div>
  </div>
</template>

<style lang="scss">
.content {
  height: 100%;
}
.app-main {
  padding-top: 104px;
  height: 100%;
  box-sizing: border-box;
}
</style>
