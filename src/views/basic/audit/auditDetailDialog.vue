<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加' : type === 'view' ? '查看' : '修改'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="业务类型" prop="businessType">
        <el-select
          v-model="form.businessType"
          placeholder="请选择业务类型"
          clearable
          size="small"
          style="width: 100%"
        >
          <el-option
            v-for="item in businessTypeOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="业务名称" prop="businessName">
        <Input clearable v-model="form.businessName" placeholder="请输入业务名称" />
      </el-form-item>
      <el-form-item label="审核节点名称" prop="nodeName">
        <Input clearable v-model="form.nodeName" placeholder="请输入审核节点名称" />
      </el-form-item>

      <el-form-item label="选择用户">
        <el-tree-select
          v-model="form.dealWithUserIds"
          multiple
          :data="treeData"
          :render-after-expand="false"
          node-key="value"
          placeholder="选择用户"
          class="width-all"
        />
      </el-form-item>
      <el-form-item label="节点步骤" prop="stepSort">
        <Input
          v-model="form.stepSort"
          @input="numberFn({ data: form, name: `stepSort`, isInt: true, min: 1 })"
          placeholder="请输入节点步骤"
        />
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
import { updateAdudit, saveAdudit, businessTypeOptions } from '@/apis/basic/audit'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'deptMapping', 'treeData'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  businessType: [{ required: true, message: '请选择', trigger: 'change' }],
  businessName: [{ required: true, message: '请填写', trigger: 'blur' }],
  nodeName: [{ required: true, message: '请填写', trigger: 'blur' }],
  stepSort: [{ required: true, message: '请填写', trigger: 'blur' }]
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
      let func = saveAdudit
      if (props.type === 'edit') {
        func = updateAdudit
      }
      const { users, dealWithUserIds, dealWithUserNames, ...data } = form.value
      if (Array.isArray(users)) {
        // 选中的是父级节点，返回叶子节点
        const leafIds = []
        users.forEach((id) => {
          const filterDept = props.deptMapping.get(id)
          if (filterDept) {
            leafIds.push(filterDept.userList.map((item) => item.userId))
          } else {
            leafIds.push(id)
          }
        })
        data.dealWithUserIds = leafIds.join(',')
      } else {
        data.dealWithUserIds = []
      }
      func(data).then((response) => {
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
