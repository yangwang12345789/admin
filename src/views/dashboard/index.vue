<template>
  <div class="welcome-container">
    <!-- <img :src="imageSrc" alt="欢迎图片" class="welcome-image" /> -->
    <h1>{{ message }}</h1>
    <h4>首页内容正在升级，敬请期待！</h4>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const message = ref('欢迎来到后台管理系统！')
const imageSrc = ref('https://source.unsplash.com/400x300/?coffee,nature')
</script>

<style scoped>
.welcome-container {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-family: Arial, sans-serif;
  text-align: center;
  margin-top: 200px;
}
</style>
