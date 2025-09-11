<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加定时任务' : '修改定时任务'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-row>
        <el-col :span="24">
          <el-form-item label="执行bean名称" prop="beanName">
            <Input v-model="form.beanName" placeholder="请输入执行bean名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="corn表达式" prop="cronExpression">
            <Input v-model="form.cronExpression" placeholder="请输入corn表达式" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="执行方法名称" prop="methodName">
            <Input v-model="form.methodName" placeholder="请输入执行方法名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="参数" prop="params">
            <Input v-model="form.params" placeholder="请输入参数" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="任务状态">
            <el-radio-group v-model="form.status">
              <el-radio
                v-for="dict in statusOptions"
                :key="dict.dictValue"
                :value="dict.dictValue"
                >{{ dict.dictLabel }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <Input v-model="form.remark" type="textarea" ::rows="3" placeholder="请输入备注" />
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
import { addJob, updateJob } from '@/apis/system/job'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  beanName: [{ required: true, message: '执行bean名称不能为空', trigger: 'blur' }],
  cronExpression: [{ required: true, message: 'corn表达式不能为空', trigger: 'blur' }],
  methodName: [{ required: true, message: '执行方法名称不能为空', trigger: 'blur' }],
  status: [{ required: true, message: '请选择任务状态', trigger: 'change' }]
})
const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const statusOptions = [
  {
    dictValue: 0,
    dictLabel: '正常'
  },
  {
    dictValue: 1,
    dictLabel: '暂停'
  }
]
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addJob
      if (props.type === 'edit') {
        func = updateJob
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
