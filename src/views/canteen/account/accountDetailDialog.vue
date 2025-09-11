<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加账户' : '修改账户'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="绑定食堂" prop="canteenId">
        <AutoComplete
          v-model="form.canteenName"
          placeholder="请选择食堂"
          :suggestionsApi="searchCanteenList"
          valueKey="mallId"
          nameKey="canteenName"
          @select="onSelectMall"
        />
      </el-form-item>

      <el-form-item label="食堂登录账户" prop="loginAccount">
        <Input v-model="form.loginAccount" placeholder="请输入食堂登录账户" />
      </el-form-item>

      <el-form-item
        label="食堂登录密码"
        prop="loginPwd"
        :rules="
          type === 'add'
            ? [{ required: true, message: '食堂登录密码不能为空', trigger: 'blur' }]
            : []
        "
      >
        <Input v-model="form.loginPwd" placeholder="请输入食堂登录密码" />
      </el-form-item>

      <el-form-item label="账号状态" prop="accountStatus">
        <el-radio-group v-model="form.accountStatus">
          <el-radio
            v-for="dict in statusOptions.filter((item) => item.value !== '')"
            :key="dict.value"
            :value="dict.value"
            >{{ dict.label }}
          </el-radio>
        </el-radio-group>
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
import { addAccount, updateAccount, searchCanteenList } from '@/apis/canteen/account'
import { ElMessage } from 'element-plus'
import { statusOptions } from '@/apis/system/user'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const onSelectMall = (val) => {
  form.value.canteenId = val.canteenId
  form.value.canteenName = val.canteenName
}

const rules = ref({
  canteenId: [{ required: true, message: '食堂名称不能为空', trigger: 'change' }],
  loginAccount: [{ required: true, message: '食堂登录账户不能为空', trigger: 'blur' }]
})

const formRef = ref()
let form = ref(Object.assign({ accountStatus: 0 }, props.data))
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addAccount
      if (props.type === 'edit') {
        func = updateAccount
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
