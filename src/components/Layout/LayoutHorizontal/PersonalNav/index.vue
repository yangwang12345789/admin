<script setup>
import { computed } from 'vue'
import Screenfull from '@components/Screenfull/index.vue'
import Dropdown from '@components/Layout/Dropdown/index.vue'
import useAuthStore from '@stores/useAuthStore'

const userStore = useAuthStore()
const name = computed(() => userStore.user?.company)
</script>

<template>
  <div class="right-menu">
    <div class="right-menu-item right-menu-notice hover-effect">
      <p class="name">{{ name }}</p>
    </div>

    <Screenfull class="right-menu-item hover-effect" />

    <Dropdown />
  </div>
</template>

<style lang="scss">
.isHorizontal .right-menu {
  display: flex;
  align-items: center;
  &:focus {
    outline: none;
  }
  .right-menu-item {
    padding: 0 8px;
    color: #ffffff;
  }
  .hover-effect {
    cursor: pointer;
  }
  .message-box .message-title {
    color: #ffffff;
  }
  .avatar-container {
    margin-right: 40px;

    .avatar-wrapper {
      display: flex;
      align-items: center;
      position: relative;

      .user-avatar {
        cursor: pointer;
        width: 40px;
        height: 40px;
        border-radius: 10px;
      }

      .el-icon-caret-bottom {
        cursor: pointer;
        position: absolute;
        right: -20px;
        top: 25px;
        font-size: 12px;
      }
    }
  }
  .name {
    font-size: 16px;
  }
}
</style>
