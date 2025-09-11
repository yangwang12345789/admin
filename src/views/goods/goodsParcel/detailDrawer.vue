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
        <span class="title">{{
          data.type === 'add' ? '新增组合品' : data.type === 'edit' ? '编辑组合品' : '组合品详情'
        }}</span>
        <span class="name">{{ data.goodsName }}</span>
        <span>{{ data.goodsNo }}</span>
      </div>
    </template>
    <template #default>
      <Detail :type="data.type" :goodsId="data.goodsId" @onRefresh="onRefresh" @close="close" />
    </template>
  </el-drawer>
</template>
<script setup>
import { ref } from 'vue'
const drawerKey = ref(Date.now())
import Detail from './goodsDetail.vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
}
const onRefresh = () => {
  emit('onRefresh')
}
</script>
