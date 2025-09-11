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
      <activeGoods
        :mallId="data.mallId"
        :mallActiveId="data.mallActiveId"
        :activeName="data.activeName"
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
const drawerKey = ref(Date.now())
import activeGoods from './activeGoods.vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefreshPreview'])

const close = () => {
  emit('onRefreshPreview')
  emit('update:modelValue', false)
}
const onRefreshPreview = () => {
  emit('onRefreshPreview')
}
</script>
