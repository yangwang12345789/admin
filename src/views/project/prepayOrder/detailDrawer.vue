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
        <span class="title">{{
          data.type === 'view' ? '预付款申请单详情' : '生成预付款申请单'
        }}</span>
        <span class="name">{{ data.prepayOrderName || data.projectName }}</span>
        <span>{{ data.prepayOrderNo || data.projectNo }}</span>
      </div>
    </template>
    <template #default>
      <Detail
        :type="data.type"
        :prepayOrderId="data.prepayOrderId"
        :purchaseOrderId="data.purchaseOrderId"
        :projectId="data.projectId"
        :prepayOrderName="data.prepayOrderName"
        @close="close"
        @onRefresh="onRefresh"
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
import Detail from './detail.vue'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
}
const onRefresh = () => {
  emit('onRefresh')
}
</script>
