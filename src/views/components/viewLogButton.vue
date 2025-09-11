<template>
  <template v-if="isLink">
    <div class="btn-link" @click="handleViewLog">
      <el-icon><View /></el-icon>查看日志
    </div>
  </template>
  <template v-else>
    <el-button size="small" link type="primary" @click="handleViewLog" icon="view"
      >查看日志</el-button
    >
  </template>
  <template v-if="logDrawerVisible">
    <logDrawer v-model="logDrawerVisible" :data="data" :fetchApi="fetchApi" :params="params" />
  </template>
</template>
<script setup>
import { ref } from 'vue'
import logDrawer from './logDrawer.vue'
const props = defineProps(['isLink', 'data', 'fetchApi', 'params'])
const logDrawerVisible = ref(false)

const handleViewLog = () => {
  logDrawerVisible.value = true
}
</script>
