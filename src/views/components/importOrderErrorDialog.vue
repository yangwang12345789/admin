<template>
  <el-dialog
    :align-center="true"
    title="提示"
    width="900px"
    :model-value="modelValue"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <div v-for="(item, index) in data.errorData" :key="index">
      <div class="error-item">{{ item }}</div>
    </div>
    <template #footer>
      <el-row class="text-left red" v-if="isBatch === true">
        共导入订单{{ data.totalOrderCount }}单，其中{{
          data.errorData.length
        }}单可能存在漏发，请仔细检查核对。<br />
        当订单实际发货物流单号数量小于商品设置的单份发货物流数量时，订单状态将变更为部分发货。
      </el-row>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="submitReissue" :loading="reissueLoading"
          >确认发货</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
const props = defineProps(['modelValue', 'data', 'isBatch'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const reissueLoading = ref(false)
const close = () => {
  emit('update:modelValue', false)
}
const submitReissue = () => {
  reissueLoading.value = true
  emit('onSubmit')
}

defineExpose({
  setLoading: (v) => (reissueLoading.value = v),
  close
})
</script>
