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
          data.type === 'order'
            ? '生成采购订单'
            : data.type === 'edit'
              ? '修改采购订单'
              : '采购订单详情'
        }}</span>
        <span class="name">{{ data.purchaseOrderName || data.projectName }}</span>
        <span>{{ data.purchaseOrderNo || data.projectNo }}</span>
      </div>
    </template>
    <template #default>
      <Detail
        :type="data.type"
        :projectId="data.projectId"
        :purchaseOrderId="data.purchaseOrderId"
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
