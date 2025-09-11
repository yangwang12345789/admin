<template>
  <el-button
    size="small"
    v-hasPermi="['logisticsReconciliation:cost:batchImportCost']"
    class="filter-item"
    type="primary"
    icon="upload"
    @click="onImport"
    >导入商品销售表</el-button
  >
  <template v-if="importFileVisible">
    <importFile
      ref="importFileRef"
      v-model="importFileVisible"
      @onSubmit="onSubmit"
      title="导入商品销售表"
    >
      <template #download>
        <div class="link">
          <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
        </div>
      </template>
    </importFile>
  </template>
</template>
<script setup>
import { ref } from 'vue'
import importFile from '@views/components/importFile.vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=企迈销售商品明细.xls'
const emit = defineEmits(['submitFileForm'])
const importFileVisible = ref(false)
const onImport = () => {
  importFileVisible.value = true
}
const importFileRef = ref()

const onSubmit = (data) => {
  emit('submitFileForm', data, 'sale')
}

defineExpose({
  setLoading: (v) => importFileRef.value.setLoading(v),
  close: () => importFileRef.value?.close()
})
</script>
