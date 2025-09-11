<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加客户信息' : type === 'view' ? '查看客户信息' : '修改客户信息'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      :disabled="type === 'view'"
    >
      <el-form-item label="客户名称" prop="cusName">
        <Input v-model="form.cusName" placeholder="请输入客户名称" />
      </el-form-item>

      <el-form-item label="联系人" prop="contact">
        <Input v-model="form.contact" placeholder="请输入联系人" />
      </el-form-item>

      <el-form-item label="业务员" prop="salesName">
        <el-input v-model="form.salesName" :disabled="true" />
      </el-form-item>

      <el-form-item label="客户手机号" prop="cusMobile">
        <Input v-model="form.cusMobile" maxlength="11" placeholder="请输入客户手机号" />
      </el-form-item>

      <el-form-item label="客户邮箱" prop="cusEmail">
        <Input v-model="form.cusEmail" placeholder="请输入客户邮箱" />
      </el-form-item>

      <el-form-item label="客户地址" prop="cusAddress">
        <Input v-model="form.cusAddress" type="textarea" placeholder="请输入客户地址" />
      </el-form-item>

      <el-form-item label="客户Logo" prop="cusLogo">
        <UploadPreviewButton v-model="form.cusLogo" :disabled="type === 'view'" />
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
import { addCustomer, updateCustomer, querySalesManByName } from '@/apis/project/customer'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type', 'leaderList'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onSelectSales = (val) => {
  form.value.salesId = val.userId
  form.value.salesName = val.showname
}
const rules = ref({
  cusName: [{ required: true, message: '客户名称不能为空', trigger: 'blur' }],
  cusMobile: [
    { required: true, message: '客户手机号不能为空', trigger: 'blur' },
    {
      validator: validatorPhone,
      message: '请输入有效的手机号',
      trigger: 'blur'
    }
  ],
  cusEmail: [{ required: true, message: '客户邮箱不能为空', trigger: 'blur' }],
  contact: [{ required: true, message: '联系人不能为空', trigger: 'blur' }],
  salesName: [
    {
      required: true,
      message: '请选择业务员',
      trigger: 'blur'
    }
  ],
  cusAddress: [{ required: true, message: '客户地址不能为空', trigger: 'blur' }]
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
      let func = addCustomer
      if (props.type === 'edit') {
        func = updateCustomer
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
