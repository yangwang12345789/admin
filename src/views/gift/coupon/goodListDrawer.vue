<template>
  <el-drawer
    :key="drawerKey"
    direction="rtl"
    :model-value="modelValue"
    size="80%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">商品配置</span>
        <span>{{ data.activeName }}</span>
      </div>
    </template>
    <template #default>
      <GiftActiveList
        :activeName="data.activeName"
        :mallId="data.mallId"
        :mallActiveId="data.mallActiveId"
        @onRefresh="onRefresh"
        @onRefreshPreview="onRefreshPreview"
      />
    </template>
    <template #footer>
      <div style="flex: auto; text-align: center">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-drawer>
</template>
<script setup>
import { ref } from 'vue'
import GiftActiveList from '@/views/gift/active/index.vue'
const drawerKey = ref(Date.now())

const props = defineProps(['modelValue', 'data'])

const emit = defineEmits(['update:modelValue', 'onRefresh', 'onRefreshPreview'])
const close = () => {
  emit('update:modelValue', false)
}
const onRefreshPreview = () => {
  emit('onRefreshPreview')
}
const onRefresh = () => {
  emit('onRefresh')
}
</script>
