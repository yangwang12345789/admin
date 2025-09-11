<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加平台信息' : type === 'view' ? '查看平台信息' : '修改平台信息'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="类目名称" prop="categoryName">
        <Input v-model="form.categoryName" placeholder="请输入类目名称" />
      </el-form-item>

      <el-form-item label="所属采购" prop="cgId">
        <el-select
          v-model="form.cgId"
          placeholder="所属采购"
          clearable
          size="small"
          style="width: 100%"
        >
          <el-option
            v-for="dict in cgOptions"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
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
import { addCategory, updateCategory } from '@/apis/basic/category'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type', 'cgOptions'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  categoryName: [{ required: true, message: '主营类目名称不能为空', trigger: 'blur' }],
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
      let func = addCategory
      if (props.type === 'edit') {
        func = updateCategory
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
