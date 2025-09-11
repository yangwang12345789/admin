<template>
  <el-dialog
    :align-center="true"
    title="选择图库照片"
    :model-value="modelValue"
    width="80%"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <galleryList :isSelect="true" ref="galleryListRef" />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import galleryList from '@views/system/gallery/index.vue'
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])
const galleryListRef = ref()
const close = () => {
  emit('update:modelValue', false)
}
const submit = () => {
  close()
  emit('onSubmit', galleryListRef.value?.getData())
}
</script>
