<template>
  <el-button
    size="small"
    v-hasPermi="['logisticsReconciliation:cost:batchImportCost']"
    class="filter-item"
    type="primary"
    icon="upload"
    @click="onImport"
    >批量导入物流对账单</el-button
  >
  <template v-if="importFileVisible">
    <importFile
      ref="importFileRef"
      v-model="importFileVisible"
      @onSubmit="submitFileForm"
      title="批量导入物流对账单"
    >
      <template #top>
        <el-form-item label="物流账单时间" prop="billingTime" class="input-required">
          <el-date-picker
            v-model="billingTime"
            type="date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            placeholder="选择日期"
            style="width: 100%"
          />
        </el-form-item>
      </template>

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
import { importLogistics, importLogisticsCheck } from '@/apis/logisticsReconciliation/index'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { outputDateAppendHSM } from '@/utils'
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=物流费用导入模板.xls'
const emit = defineEmits(['onRefresh'])
const importFileVisible = ref(false)
const onImport = () => {
  importFileVisible.value = true
}
const importFileRef = ref()

const loading = ref(false)
const resultMap = ref()
const billingTime = ref()
const submitFileForm = (data) => {
  if (!billingTime.value) {
    ElMessage.error('请选择物流账单时间')
    return
  }

  const formData = new FormData()
  formData.append('file', data)
  formData.append('billingTime', outputDateAppendHSM(billingTime.value))
  importLogistics(formData).then((response) => {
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
  importLogisticsCheck(formData).then((response) => {
    loading.value = false
    if (response.resCode == 200) {
      resultMap.value =
        '可导入订单' + response.data.totalCount + '条，总物流费用为' + response.data.totalSendFee

      ElMessage.success('核对成功')
    } else {
      ElMessage.error(response.msg)
    }
  })
}
</script>
