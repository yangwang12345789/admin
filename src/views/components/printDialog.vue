<template>
  <el-dialog
    :align-center="true"
    :title="type === 'print' ? '打印项目信息' : '项目信息'"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <projectInfo id="projectInfoPrint" :printInfo="data" :type="type"></projectInfo>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button v-if="hasPrint" type="primary" v-print="'#projectInfoPrint'">打 印</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import projectInfo from './projectInfo.vue'

const props = defineProps({
  modelValue: {
    type: Boolean
  },
  data: {
    type: Object
  },
  hasPrint: {
    type: Boolean,
    default: true
  },
  type: {
    type: String
  }
})
const emit = defineEmits(['update:modelValue', 'onRefresh', 'type'])

const close = () => {
  emit('update:modelValue', false)
}
</script>
