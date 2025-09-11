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
        <span class="title">修改收货地址信息</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" label-width="120px">
      <el-form-item label="地址类型" prop="addressType" class="input-required">
        <el-radio-group v-model="form.addressType">
          <el-radio :value="1">单个地址</el-radio>
          <el-radio :value="2">多个地址</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.addressType === 1">
        <el-form-item
          label="收货人名称"
          prop="receiptName"
          :rules="[{ required: true, message: '收货人不能为空', trigger: 'blur' }]"
        >
          <Input v-model="form.receiptName" placeholder="请输入收货人名称" />
        </el-form-item>
        <el-form-item
          label="收货人手机号"
          prop="receiptMobile"
          :rules="[
            {
              required: true,
              message: '手机号格式错误',
              trigger: 'blur',
              validator: validatorPhone
            }
          ]"
        >
          <Input v-model="form.receiptMobile" placeholder="请输入收货人手机号" />
        </el-form-item>

        <el-form-item
          label="地址"
          prop="receiptAddress"
          :rules="[{ required: true, message: '地址不能为空', trigger: 'blur' }]"
        >
          <Input v-model="form.receiptAddress" type="textarea" :rows="4" placeholder="请输入地址" />
        </el-form-item>
      </template>

      <el-form-item v-if="form.addressType === 2" label="地址附件" prop="addressUrl" class="file">
        <UploadList
          v-model="form.addressUrl"
          :limit="1"
          ref="addressUrlRef"
          :url="uploadListUrl"
          @onSuccess="onUploadSuccess"
        />
        <div class="width-all" style="color: red; line-height: 1">
          <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
        </div>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" :loading="loading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref, watchEffect } from 'vue'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import cloneDeep from 'lodash/cloneDeep'
const { validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=收货信息表.xls'
const formRef = ref()
let form = ref(cloneDeep(props.data))

const addressUrlRef = ref()
const uploadListUrl = '/admin/offlineBusiness/purchaseOrder/addressFileUpload'
watchEffect(() => {
  if (props.data.addressUrl) {
    addressUrlRef.value?.setFileList(props.data.addressUrl)
  }
})
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const onUploadSuccess = (data) => {
  form.value.addressNum = data.addressNum
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      props
        .submitApi({
          ...form.value,
          addressUrl:
            form.value.addressUrl && form.value.addressUrl.length > 0
              ? form.value.addressUrl[0]?.fileUrl
              : null
        })
        .then((response) => {
          loading.value = false
          if (response.resCode == '200') {
            close()

            ElMessage.success('收货地址修改成功')
            emit('onRefresh')
          }
        })
    }
  })
}
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
</style>
