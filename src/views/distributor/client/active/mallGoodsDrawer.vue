<template>
  <el-drawer
    :key="drawerKey"
    direction="rtl"
    :model-value="modelValue"
    size="85%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">商品配置</span>
        <span class="subtitle">{{ props.data.channelName }}</span>
      </div>
    </template>
    <template #default>
      <mallGoods :mallName="data.mallName" :mallId="data.mallId" @close="close" />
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
import mallGoods from './mallGoods.vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
  emit('onRefresh')
  drawerKey.value = Date.now()
}
</script>
