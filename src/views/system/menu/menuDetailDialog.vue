<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加菜单' : '修改菜单'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-row>
        <el-col :span="24">
          <el-form-item label="上级菜单" class="input-required">
            <el-tree-select
              class="block"
              v-model="form.parentId"
              :default-expanded-keys="[0]"
              :check-strictly="true"
              :data="menuOptions"
              :props="defaultProps"
              placeholder="选择上级菜单"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="菜单类型" prop="type">
            <el-radio-group v-model="form.type">
              <el-radio :value="0">目录</el-radio>
              <el-radio :value="1">菜单</el-radio>
              <el-radio :value="2">按钮</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24" v-if="form.type != 2 && form.meta">
          <el-form-item label="菜单图标">
            <Input
              v-model="form.meta.icon"
              placeholder="点击选择图标"
              v-popover="popoverRef"
              readonly
            >
              <template #prefix>
                <span>
                  <svg-icon
                    v-if="form.meta.icon"
                    :icon-class="form.meta.icon"
                    class="el-input__icon"
                    style="height: 32px; width: 16px"
                  />
                  <el-icon v-else><Search /></el-icon>
                </span>
              </template>
            </Input>
            <el-popover
              ref="popoverRef"
              placement="bottom-start"
              width="460"
              trigger="click"
              virtual-triggering
              @show="onShow"
            >
              <IconSelect ref="iconSelecRef" @selected="selected" />
            </el-popover>
          </el-form-item>
        </el-col>
        <el-col :span="12" v-if="form.meta">
          <el-form-item label="菜单名称" prop="meta.title">
            <Input v-model="form.meta.title" placeholder="请输入菜单名称" />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="显示排序" prop="orderNum">
            <Input
              @input="
                numberFn({
                  data: form,
                  name: `orderNum`,
                  isInt: true
                })
              "
              placeholder="请输入排序"
              v-model="form.orderNum"
              controls-position="right"
            />
          </el-form-item>
        </el-col>
        <template v-if="form.type != 2">
          <el-col :span="12">
            <el-form-item label="路由地址" prop="path">
              <Input v-model="form.path" placeholder="请输入路由地址" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="名称" prop="name">
              <Input v-model="form.name" placeholder="请输入名称，首字母必须为大写" />
            </el-form-item>
          </el-col>
          <el-col :span="12" v-if="form.type === 1">
            <el-form-item
              label="组件路径"
              :rules="[{ required: true, message: '组件路径不能为空', trigger: 'blur' }]"
            >
              <Input v-model="form.component" placeholder="请输入组件路径" />
            </el-form-item>
          </el-col>
        </template>
        <el-col :span="12" v-if="form.type != 0">
          <el-form-item label="权限标识">
            <Input v-model="form.perms" placeholder="请输入权限标识" maxlength="50" />
          </el-form-item>
        </el-col>
        <el-col :span="12" v-if="form.type != 2">
          <el-form-item label="显示状态">
            <el-radio-group v-model="form.hidden">
              <el-radio
                v-for="dict in visibleOptions"
                :key="dict.dictValue"
                :value="dict.dictValue"
                >{{ dict.dictLabel }}</el-radio
              >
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
import { computed, ref } from 'vue'
import { traverseTree } from '@/utils'
import { addMenu, updateMenu } from '@/apis/system/menu'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type', 'treeData'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])

const defaultProps = {
  children: 'children',
  label: 'label',
  value: 'menuId'
}
const rules = ref({
  name: [{ required: true, message: '名称不能为空', trigger: 'blur' }],
  orderNum: [{ required: true, message: '菜单顺序不能为空', trigger: 'blur' }],
  ['meta.title']: [{ required: true, message: '菜单名称不能为空', trigger: 'blur' }],
  path: [{ required: true, message: '路由地址不能为空', trigger: 'blur' }]
})
const formRef = ref()
let form = ref(Object.assign({ hidden: 0 }, props.data))

const loading = ref(false)
const visibleOptions = [
  {
    dictValue: 0,
    dictLabel: '显示'
  },
  {
    dictValue: 1,
    dictLabel: '隐藏'
  }
]

const menuOptions = computed(() => {
  const menu = {
    menuId: 0,
    title: '主菜单',
    meta: { title: '主菜单' },
    children: props.treeData
  }

  const _menuOptions = traverseTree([menu], (node) => ({
    label: node.title
  }))
  return _menuOptions
})

const iconSelecRef = ref()
const popoverRef = ref()
const onShow = () => {
  iconSelecRef.value.reset()
}

function selected(name) {
  form.value.meta.icon = name
}
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addMenu
      if (props.type === 'edit') {
        func = updateMenu
      }
      const { meta, ...formData } = form.value
      const { title, icon } = meta || {}
      func({
        ...formData,
        title,
        icon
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
</script>
