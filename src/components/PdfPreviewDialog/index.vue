<template>
  <span class="link" @click="onOpen">
    <slot> {{ file.fileName }}</slot>
  </span>

  <el-dialog
    :align-center="true"
    append-to-body
    :close-on-click-modal="false"
    v-if="dialogVisible"
    v-model="dialogVisible"
    :title="file.fileName"
    width="800"
  >
    <pdf v-if="file.fileUrl.indexOf('.pdf') > -1" :src="file.fileUrl" />
    <div v-else style="text-align: center">
      <img :src="file.fileUrl" :alt="file.fileName" />
    </div>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onClose">取消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
import pdf from './pdf.vue'

const props = defineProps({
  file: {
    type: Object,
    default: () => ({
      fileName: '',
      fileUrl: ''
    })
  }
})
const dialogVisible = ref(false)
const onOpen = () => {
  dialogVisible.value = true
}
const onClose = () => {
  dialogVisible.value = false
}
</script>
<style lang="scss" scoped>
.link {
  width: 14px;
  cursor: pointer;
}
</style>
