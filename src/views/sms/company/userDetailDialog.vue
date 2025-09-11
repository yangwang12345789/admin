<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加成员' : '修改成员'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="成员名称" prop="userName">
        <Input v-model="form.userName" placeholder="请输入成员名称" />
      </el-form-item>

      <el-form-item label="成员手机号" prop="userMobile">
        <Input v-model="form.userMobile" placeholder="请输入成员手机号" />
      </el-form-item>

      <el-form-item label="成员类型" prop="userType">
        <el-radio-group v-model="form.userType">
          <el-radio
            v-for="item in userTypeOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :value="item.value"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="生日日期" prop="birthday">
        <el-date-picker
          v-model="form.birthday"
          :default-time="getDefaultTime()"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="请选择生日日期"
          class="width-all"
        />
      </el-form-item>

      <el-form-item label="成员备注" prop="userRemark">
        <Input v-model="form.userRemark" type="textarea" placeholder="请输入成员备注" />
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
import { addCompanyUser, updateCompanyUser, userTypeOptions } from '@/apis/sms/company'
import { ElMessage } from 'element-plus'
import { getDefaultTime } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  userName: [{ required: true, message: '成员名称不能为空', trigger: 'blur' }],
  userMobile: [{ required: true, validator: validatorPhone, trigger: 'blur' }],
  userType: [{ required: true, message: '请选择成员类型', trigger: 'change' }],
  birthday: [{ required: true, message: '请选择生日日期', trigger: 'change' }]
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
      let func = addCompanyUser
      if (props.type === 'edit') {
        func = updateCompanyUser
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
