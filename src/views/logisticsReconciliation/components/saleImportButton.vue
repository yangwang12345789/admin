<template>
  <el-button
    size="small"
    v-hasPermi="['logisticsReconciliation:cost:batchImportSale']"
    class="filter-item"
    type="primary"
    icon="upload"
    @click="onImport"
    >批量导入销售订单</el-button
  >
  <template v-if="importFileVisible">
    <importFile
      ref="importFileRef"
      v-model="importFileVisible"
      @onSubmit="submitFileForm"
      title="批量导入销售订单"
    >
      <template #bottom>
        <el-form-item label="返回信息" prop="resultMap" style="margin-top: 20px">
          <Input v-model="resultMap" type="textarea" :rows="3" :disabled="true" />
        </el-form-item>
      </template>
      <template #footer>
        <el-button type="primary" :loading="loading" @click="onCheck">核对订单</el-button>
      </template>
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
import { importJkyOrder, importJkyOrderCheck } from '@/apis/logisticsReconciliation/index'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=吉客云销售订单导入模板.xls'
const emit = defineEmits(['onRefresh'])
const loading = ref(false)
const resultMap = ref()
const importFileVisible = ref(false)
const onImport = () => {
  importFileVisible.value = true
}
const importFileRef = ref()
const submitFileForm = (data) => {
  const formData = new FormData()
  formData.append('file', data)
  importJkyOrder(formData).then((response) => {
    if (response.resCode === '200') {
      importFileRef.value.close()
      ElMessage.success('导入成功')
      emit('onRefresh')
    }
  })
}

const onCheck = () => {
  const fileList = importFileRef.value?.getFileList() || []
  if (fileList.length === 0) {
    ElMessage.error('请上传文件')
    return
  }

  const data = fileList[fileList.length - 1].raw
  const formData = new FormData()
  formData.append('file', data)

  loading.value = true
  importJkyOrderCheck(formData).then((response) => {
    loading.value = false
    if (response.resCode == 200) {
      resultMap.value = '可导入订单' + response.data.totalCount + '条'

      ElMessage.success('核对成功')
    } else {
      ElMessage.error(response.msg)
    }
  })
}
</script>
