<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加角色' : '修改角色'"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="角色名称" prop="roleName">
        <Input v-model="form.roleName" placeholder="请输入角色名称" />
      </el-form-item>
      <el-form-item label="所属部门" prop="deptId">
        <el-select v-model="form.deptId" placeholder="请选择所属部门" clearable style="width: 100%">
          <el-option
            v-for="dict in deptOptions"
            :key="dict.deptId"
            :label="dict.name"
            :value="dict.deptId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="排序" prop="sort">
        <Input
          v-model="form.sort"
          @input="
            numberFn({
              data: form,
              name: `sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          controls-position="right"
        />
      </el-form-item>
      <el-form-item label="菜单权限" class="input-required">
        <el-tree
          class="block"
          ref="menu"
          :data="menuOptions"
          show-checkbox
          node-key="menuId"
          empty-text="加载中，请稍后"
          :props="defaultProps"
        />
      </el-form-item>
      <el-form-item label="备注">
        <Input v-model="form.remark" type="textarea" placeholder="请输入内容" />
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
import { onMounted, reactive, ref } from 'vue'
import { addRole, updateRole } from '@/apis/system/role'
import { ElMessage } from 'element-plus'
import { getDeptAll } from '@/apis/system/dept'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'menuOptions'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  roleName: [{ required: true, message: '角色名称不能为空', trigger: 'blur' }],
  roleName: [{ required: true, message: '角色名称不能为空', trigger: 'blur' }],
  deptId: [{ required: true, message: '所属部门不能为空', trigger: 'change' }],
  sort: [{ required: true, message: '角色排序不能为空', trigger: 'blur' }]
})

const formRef = ref()
let form = ref(props.data)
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

const defaultProps = {
  children: 'children',
  label: function (data) {
    return data.title
  }
}

const getMenuAllCheckedKeys = () => {
  // 目前被选中的菜单节点
  const checkedKeys = menu.value.getHalfCheckedKeys()
  // 半选中的菜单节点
  const halfCheckedKeys = menu.value.getCheckedKeys()
  checkedKeys.unshift.apply(checkedKeys, halfCheckedKeys)
  return checkedKeys
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      form.value.menuIdList = getMenuAllCheckedKeys()
      let func = addRole
      if (props.type === 'edit') {
        func = updateRole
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

const menu = ref()
defineExpose({
  setCheckedIds: (ids) => {
    menu.value?.setCheckedKeys(ids)
  }
})

onMounted(() => {
  getDeptList()
})
</script>
