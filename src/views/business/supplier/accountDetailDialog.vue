<template>
  <el-dialog
    :align-center="true"
    title="修改账号"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-row>
        <el-col :span="24">
          <el-form-item label="账号名称" prop="username">
            <Input v-model="form.username" placeholder="请输入账号名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="密码" prop="password">
            <Input v-model="form.password" type="password" placeholder="请输入密码" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="账号类型" prop="accountType">
            <el-radio-group v-model="form.accountType">
              <el-radio :value="0">商家自营</el-radio>
              <el-radio :value="1">平台代理</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="账号状态" prop="status">
            <el-radio-group v-model="form.status">
              <el-radio
                v-for="item in statusOptions.filter((item) => item.value !== '')"
                :key="item.value"
                :value="item.value"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
        </el-col>

        <el-col :span="24">
          <el-form-item label="所属采购名称" prop="cgId">
            <el-select
              v-model="form.cgId"
              placeholder="供应商所属采购"
              clearable
              style="width: 100%"
            >
              <el-option
                v-for="dict in cgUserOptions"
                :key="dict.cgId"
                :label="dict.cgName"
                :value="dict.cgId"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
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
import { updateSupplierUser, statusOptions } from '@/apis/supplier/supplier'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'cgUserOptions'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  username: [{ required: true, message: '账号名称不能为空', trigger: 'blur' }],
  cgId: [{ required: true, message: '请选择所属采购', trigger: 'change' }]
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
      updateSupplierUser(form.value).then((response) => {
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
