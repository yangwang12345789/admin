<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加平台信息' : type === 'view' ? '查看平台信息' : '修改平台信息'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="平台名称" prop="platformName">
        <Input v-model="form.platformName" placeholder="请输入平台名称" />
      </el-form-item>

      <el-form-item label="联系人" prop="contact">
        <Input v-model="form.contact" placeholder="请输入联系人" />
      </el-form-item>

      <el-form-item label="手机号" prop="platformMobile">
        <Input v-model="form.platformMobile" maxlength="11" placeholder="请输入客户手机号" />
      </el-form-item>

      <el-form-item label="邮箱" prop="email">
        <Input v-model="form.email" placeholder="请输入客户邮箱" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { addPlatform, updatePlatform } from '@/apis/project/platform'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  platformName: [{ required: true, message: '平台名称不能为空', trigger: 'blur' }],
  platformMobile: [
    { required: true, message: '手机号不能为空', trigger: 'blur' },
    {
      validator: validatorPhone,
      message: '请输入有效的手机号',
      trigger: 'blur'
    }
  ],
  email: [{ required: true, message: '邮箱不能为空', trigger: 'blur' }],
  contact: [{ required: true, message: '不能为空', trigger: 'blur' }]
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
      let func = addPlatform
      if (props.type === 'edit') {
        func = updatePlatform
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
