<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">{{ type === 'view' ? '查看交付信息' : '确认交付' }}</span>
        <span class="subtitle">{{ data.projectName }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="上传合同" prop="contractUrl">
        <UploadList
          :disabled="type === 'view'"
          type="picture-card"
          accept=".jpg,.jpeg,.png"
          :limit="5"
          :tips="deliveryTips"
          v-model="form.contractUrl"
          ref="contractUrlRef"
        />
      </el-form-item>
      <el-form-item label="上传收货单" class="form_contract" prop="receiptUrl">
        <UploadList
          :disabled="type === 'view'"
          type="picture-card"
          accept=".jpg,.jpeg,.png"
          :limit="5"
          :tips="deliveryTips"
          v-model="form.receiptUrl"
          @onSuccess="onValidate('receiptUrl')"
          ref="receiptUrlRef"
        />
      </el-form-item>
      <el-form-item label="其他" prop="otherFinishUrl">
        <UploadList
          :disabled="type === 'view'"
          type="picture-card"
          accept=".jpg,.jpeg,.png"
          :limit="5"
          :tips="deliveryTips"
          v-model="form.otherFinishUrl"
          ref="otherFinishUrlRef"
        />
      </el-form-item>
      <el-form-item label="交付备注" prop="finishRemark">
        <Input v-model="form.finishRemark" type="textarea" placeholder="请输入交付备注信息" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, watchEffect } from 'vue'
import { confirmDelivery } from '@/apis/project/order'
import { ElMessage } from 'element-plus'
import { isEmpty } from 'lodash'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  receiptUrl: [{ required: true, message: '请上传收货单', trigger: 'change' }]
})
const deliveryTips = '格式为jpg或png图片；图片大小限制为5M; 最多可上传5张；'
const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const receiptUrlRef = ref()
const contractUrlRef = ref()
const otherFinishUrlRef = ref()

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      const { contractUrl = [], receiptUrl = [], otherFinishUrl = [], ...formData } = form.value

      if (contractUrl.length) {
        formData.contractUrl = contractUrl.map((item) => item.fileUrl).join(',')
      }
      if (receiptUrl.length) {
        formData.receiptUrl = receiptUrl.map((item) => item.fileUrl).join(',')
      }
      if (otherFinishUrl.length) {
        formData.otherFinishUrl = otherFinishUrl.map((item) => item.fileUrl).join(',')
      }
      confirmDelivery(formData).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()

          ElMessage.success('交付成功')
          emit('onRefresh')
        }
      })
    }
  })
}

watchEffect(() => {
  if (props.data?.contractUrl && typeof props.data?.contractUrl === 'string') {
    contractUrlRef.value?.setFileList(
      props.data.contractUrl?.split(',').map((item) => ({ fileUrl: item, isHover: false }))
    )
  }
  if (props.data?.receiptUrl && typeof props.data?.receiptUrl === 'string') {
    receiptUrlRef.value?.setFileList(
      props.data.receiptUrl?.split(',').map((item) => ({ fileUrl: item, isHover: false }))
    )
  }
  if (props.data?.otherFinishUrl && typeof props.data?.otherFinishUrl === 'string') {
    otherFinishUrlRef.value?.setFileList(
      props.data.otherFinishUrl?.split(',').map((item) => ({ fileUrl: item, isHover: false }))
    )
  }
})
</script>
