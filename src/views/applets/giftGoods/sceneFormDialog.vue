<template>
  <el-dialog
    :align-center="true"
    title="修改场景"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="场景" prop="giftSceneIds" class="input-required">
        <el-checkbox-group v-model="form.giftSceneIds">
          <el-checkbox
            v-for="dict in giftSceneIdOptions"
            :key="dict.value"
            :value="dict.value"
            name="giftSceneIds"
            >{{ dict.label }}</el-checkbox
          >
        </el-checkbox-group>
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
import { ref } from 'vue'
import { updateGiftGoodsScene } from '@/apis/applets/goods'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'giftSceneIdOptions'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const validateLabelIds = (rule, value, callback) => {
  if (form.value.giftSceneIds.length === 0) {
    callback(new Error('请至少选择一种场景'))
  } else {
    callback()
  }
}
const rules = ref({
  giftSceneIds: [{ validator: validateLabelIds, trigger: 'change' }]
})

const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let data = {
        miniGiftGoodsId: form.value.miniGiftGoodsId,
        giftSceneIds: form.value.giftSceneIds.sort().toString()
      }
      updateGiftGoodsScene(data).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
