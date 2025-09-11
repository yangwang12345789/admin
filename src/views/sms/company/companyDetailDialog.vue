<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加企业' : '修改企业'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="企业名称" prop="comCompany">
        <Input v-model="form.comCompany" placeholder="请输入企业名称" />
      </el-form-item>

      <el-form-item label="联系人" prop="comName">
        <Input v-model="form.comName" placeholder="请输入联系人" />
      </el-form-item>

      <el-form-item label="联系电话" prop="comMobile">
        <Input v-model="form.comMobile" placeholder="请输入联系电话" />
      </el-form-item>

      <el-form-item label="服务有效期" prop="limitTime">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="选择服务有效期"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="企业备注" prop="comRemark">
        <Input v-model="form.comRemark" type="textarea" placeholder="请输入企业备注" />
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
import { addCompany, updateCompany } from '@/apis/sms/company'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  comCompany: [{ required: true, message: '企业名称不能为空', trigger: 'blur' }],
  comName: [{ required: true, message: '联系人不能为空', trigger: 'blur' }],
  comMobile: [{ required: true, validator: validatorPhone, trigger: 'blur' }],
  limitTime: [{ required: true, message: '请选择服务有效期', trigger: 'change' }]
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
      let func = addCompany
      if (props.type === 'edit') {
        func = updateCompany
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
