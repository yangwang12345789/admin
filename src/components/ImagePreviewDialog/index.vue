<template>
  <span class="link" @click="onOpen">
    {{ file.fileName }}
  </span>

  <el-dialog
    :align-center="true"
    append-to-body
    :close-on-click-modal="false"
    v-if="dialogVisible"
    v-model="dialogVisible"
    width="500"
    class="my-dialog-box single-dialog"
  >
    <template #header>
      <div>
        <span class="title">{{ file.fileName }}</span>
        <span class="subtitle">{{ subtitle }}</span>
      </div>
    </template>
    <vue-qr v-if="isQr" :text="file.fileUrl" :size="260" />
    <img v-else :src="file.fileUrl" :alt="file.fileName" />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="onClose">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref } from 'vue'
import vueQr from 'vue-qr/src/packages/vue-qr.vue'

const props = defineProps({
  file: {
    type: Object,
    default: () => ({
      fileName: '',
      fileUrl: ''
    })
  },
  isQr: {
    type: Boolean,
    default: false
  },
  subtitle: {
    type: String,
    default: ''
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
<style lang="scss">
.single-dialog .el-dialog__body {
  display: flex;
  justify-content: center;
}
</style>
