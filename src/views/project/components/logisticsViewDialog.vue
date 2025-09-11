<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">查看物流</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <div v-if="data.sendName" style="margin-bottom: 20px">
      <p style="margin-bottom: 10px"><span>物流名称：</span>{{ data.sendName || '-' }}</p>
      <p style="margin-bottom: 10px"><span>物流单号：</span>{{ data.sendNo || '-' }}</p>
    </div>
    <div v-if="data.data && data.data.length">
      <el-col v-for="(item, index) in data.data" :key="index" :span="24">
        <el-form-item :label="item.time">
          <Input v-model="item.context" type="textarea" :rows="3" :disabled="true" />
        </el-form-item>
      </el-col>
    </div>
    <div v-else>暂无物流信息</div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  data: {
    default: {
      data: []
    }
  }
})

const emit = defineEmits(['update:modelValue', 'onRefresh'])

const close = () => {
  emit('update:modelValue', false)
  emit('onRefresh')
}
</script>
