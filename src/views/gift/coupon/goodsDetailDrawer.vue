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
        <span class="title">商品详情</span>
        <span class="name">{{ data.goodsName }}</span>
        <span>{{ data.goodsNo }}</span>
      </div>
    </template>
    <template #default>
      <Detail :type="data.type" :mallGoodsId="data.mallGoodsId" :getDetailApi="getDetailApi" />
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
import Detail from './goodsDetail.vue'
const props = defineProps(['modelValue', 'data', 'getDetailApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
}
</script>
