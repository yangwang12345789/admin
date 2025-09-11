<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加礼物支票模板' : '修改礼物支票模板'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="礼物支票名称" prop="codeTempName">
        <Input v-model="form.codeTempName" placeholder="请输入礼物支票名称" />
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" :rows="4" placeholder="请输入备注" />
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
import { addCodeTemp, updateCodeTemp } from '@/apis/applets/code'

import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  codeTempName: [{ required: true, message: '礼物支票名称不能为空', trigger: 'blur' }]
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
      let func = addCodeTemp
      if (props.type === 'edit') {
        func = updateCodeTemp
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
