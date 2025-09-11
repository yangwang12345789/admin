<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加用户' : '修改用户'"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-row>
        <el-col :span="24" v-show="type === 'edit'">
          <el-form-item label="编码" prop="userNo">
            <Input v-model="form.userNo" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="登录账号" prop="username" class="width-all">
            <Input v-model="form.username" placeholder="请输入登录账号" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="用户名" prop="showname">
            <Input v-model="form.showname" placeholder="请输入用户名" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="所属部门" prop="deptId">
            <el-select v-model="form.deptId" placeholder="请选择所属部门" clearable>
              <el-option
                v-for="dict in deptOptions"
                :key="dict.deptId"
                :label="dict.name"
                :value="dict.deptId"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="密码" prop="newPassword">
            <Input v-model="form.newPassword" placeholder="请输入密码" type="newPassword" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="手机号码" prop="mobile">
            <Input v-model="form.mobile" placeholder="请输入手机号码" maxlength="11" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="邮箱" prop="email">
            <Input v-model="form.email" placeholder="请输入邮箱" maxlength="50" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="角色" prop="roleIds">
            <el-checkbox-group v-model="form.roleIds">
              <el-checkbox
                v-for="item in roleOptions"
                :key="item.roleId"
                :value="item.roleId"
                name="roleIds"
                >{{ item.roleName }}</el-checkbox
              >
            </el-checkbox-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="状态">
            <el-radio-group v-model="form.status">
              <el-radio
                v-for="dict in statusOptions.filter((item) => item.value !== '')"
                :key="dict.value"
                :value="dict.value"
                >{{ dict.label }}
              </el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="销售项目管理数据权限" class="mul-row">
            <el-radio-group v-model="form.dataPermission">
              <el-radio :value="0">全部数据</el-radio>
              <el-radio :value="1">部门数据</el-radio>
              <el-radio :value="2">账号数据</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="采购商品管理和供应商管理操作权限" class="mul-row">
            <el-radio-group v-model="form.dataOperatePermission">
              <el-radio :value="0">全部数据</el-radio>
              <el-radio :value="1">账号数据</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="分销商数据权限">
            <el-radio-group v-model="form.distributorDataPermission">
              <el-radio :value="0">全部数据</el-radio>
              <el-radio :value="1">账号数据</el-radio>
            </el-radio-group>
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
import { onMounted, ref } from 'vue'
import { addUser, updateUser } from '@/apis/system/user'
import { ElMessage } from 'element-plus'
import { getDeptAll } from '@/apis/system/dept'
import { getRoleAll } from '@/apis/system/role'
import { statusOptions } from '@/apis/system/user'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  username: [{ required: true, message: '登录名称不能为空', trigger: 'blur' }],
  showname: [{ required: true, message: '用户名称不能为空', trigger: 'blur' }],
  deptId: [{ required: true, message: '所属部门不能为空', trigger: 'change' }],
  roleIds: [{ required: true, message: '角色不能为空', trigger: 'change' }],
  email: [
    { required: true, message: '邮箱地址不能为空', trigger: 'blur' },
    {
      type: 'email',
      message: '请输入正确的邮箱地址',
      trigger: ['blur', 'change']
    }
  ],
  mobile: [
    { required: true, message: '手机号码不能为空', trigger: 'blur' },
    {
      pattern: /^1[3|4|5|6|7|8|9][0-9]\d{8}$/,
      message: '请输入正确的手机号码',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
let form = ref(Object.assign(props.data, { newPassword: '' }))
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
/** 查询部门列表 */
const deptOptions = ref()
const getDeptList = () => {
  getDeptAll().then((response) => {
    deptOptions.value = response.data
  })
}
/** 查询角色列表 */
const roleOptions = ref()
const getRoleList = () => {
  getRoleAll().then((response) => {
    roleOptions.value = response.data
  })
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addUser
      if (props.type === 'edit') {
        func = updateUser
      }
      func({
        ...form.value,
        password: form.value.newPassword ? form.value.newPassword : props.data.password
      }).then((response) => {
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

onMounted(() => {
  getDeptList()
  getRoleList()
})
</script>
<style lang="scss">
.dialog-footer {
  text-align: right;
}
.mul-row label {
  line-height: 20px;
}
</style>
