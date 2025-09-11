<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '新增' : type === 'edit' ? '编辑' : '查看'"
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
      <el-form-item label="门店名称" prop="storeName">
        <Input v-model="form.storeName" placeholder="请输入门店名称" />
      </el-form-item>

      <el-form-item label="门店地址" prop="storeAddress">
        <Input v-model="form.storeAddress" placeholder="请输入门店地址" />
      </el-form-item>

      <el-form-item label="店长" prop="storeManager">
        <Input v-model="form.storeManager" placeholder="请输入店长" />
      </el-form-item>

      <el-form-item label="联系电话" prop="managerMobile">
        <Input v-model="form.managerMobile" placeholder="请输入联系电话" />
      </el-form-item>

      <el-form-item label="门店地址经度" prop="storeLongitude">
        <Input v-model="form.storeLongitude" placeholder="请输入门店地址经度" />
      </el-form-item>

      <el-form-item label="门店地址维度" prop="storeLatitude">
        <Input v-model="form.storeLatitude" placeholder="请输入门店地址维度" /> </el-form-item
    ></el-form>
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
import { ref } from 'vue'
import { updateMiniCoffeeStore, saveMiniCoffeeStore } from '@/apis/coffeemini/store'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone, validatorLongitude, validatorLatitude } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  storeName: [{ required: true, message: '门店名称不能为空', trigger: 'blur' }],
  storeAddress: [{ required: true, message: '门店地址不能为空', trigger: 'blur' }],
  storeManager: [{ required: true, message: '店长不能为空', trigger: 'blur' }],
  storeLongitude: [{ required: true, trigger: 'blur', validator: validatorLongitude }],
  storeLatitude: [{ required: true, trigger: 'blur', validator: validatorLatitude }],
  managerMobile: [
    { required: true, message: '联系电话不能为空', trigger: 'blur' },
    {
      message: '请输入正确的手机号码',
      trigger: 'blur',
      validator: validatorPhone
    }
  ]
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
      let func = saveMiniCoffeeStore
      if (props.type === 'edit') {
        func = updateMiniCoffeeStore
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
