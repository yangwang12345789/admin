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
        <span class="title">套餐情况</span>
        <span>{{ data.goodsName }}</span>
      </div>
    </template>
    <template #default>
      <GoodsPackage :goodsId="data.goodsId" :operateDataStatus="data.operateDataStatus" />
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
import GoodsPackage from './goodsPackage.vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const close = () => {
  emit('update:modelValue', false)
}
</script>
