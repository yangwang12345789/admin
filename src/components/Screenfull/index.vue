<script setup>
import { ref } from 'vue'

const isFull = ref(false)

const toggleFullScreen = () => {
  if (!document?.fullscreenElement && !isFull.value) {
    // 进入全屏
    document.documentElement?.requestFullscreen().then(() => {
      isFull.value = true
    })
  } else {
    // 退出全屏
    if (document?.exitFullscreen) {
      document?.exitFullscreen().then(() => {
        isFull.value = false
      })
    }
  }
}
</script>

<template>
  <div>
    <svg-icon :icon-class="isFull ? 'exit-fullscreen' : 'fullscreen'" @click="toggleFullScreen" />
  </div>
</template>

<style scoped>
.screenfull-svg {
  display: inline-block;
  cursor: pointer;
  fill: #5a5e66;
  width: 20px;
  height: 20px;
  vertical-align: 10px;
}
</style>
