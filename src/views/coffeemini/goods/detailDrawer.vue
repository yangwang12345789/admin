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
        <span class="title">{{ data.type === 'view' ? '商品详情' : '修改商品' }}</span>
        <span class="name">{{ data.goodsName }}</span>
        <span>{{ data.goodsNo }}</span>
      </div>
    </template>
    <template #default>
      <Detail
        :type="data.type"
        :fetchApi="fetchApi"
        :editApi="editApi"
        :mallGoodsId="data.mallGoodsId"
        @onRefresh="onRefresh"
        @close="close"
      />
    </template>
  </el-drawer>
</template>
<script setup>
import { ref } from 'vue'
const drawerKey = ref(Date.now())
import Detail from './detail.vue'
const props = defineProps(['modelValue', 'data', 'fetchApi', 'editApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
}
const onRefresh = () => {
  emit('onRefresh')
}
</script>
