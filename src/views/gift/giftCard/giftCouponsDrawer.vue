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
        <span class="title">礼券列表</span>
        <span>{{ data.boxShowName }}</span>
        <span>{{ data.mallName }}</span>
      </div>
    </template>
    <template #default>
      <coupons :mallName="data.mallName" :boxTempId="data.boxTempId" />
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
import coupons from './coupons.vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const close = () => {
  emit('update:modelValue', false)
}
</script>
