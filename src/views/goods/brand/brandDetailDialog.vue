<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加品牌' : '修改品牌'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="品牌名称" prop="brandName">
        <Input v-model="form.brandName" placeholder="请输入品牌名称" />
      </el-form-item>

      <el-form-item label="品牌图片" prop="brandUrl">
        <UploadPreviewButton v-model="form.brandUrl" @onSuccess="onValidate('brandUrl')" />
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
import { addBrand, updateBrand } from '@/apis/goods/brand'
import { ElMessage } from 'element-plus'
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  brandName: [{ required: true, message: '品牌名称不能为空', trigger: 'blur' }]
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
      let func = addBrand
      if (props.type === 'edit') {
        func = updateBrand
      }
      func(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success(props.type === 'add' ? '新增成功' : '修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
