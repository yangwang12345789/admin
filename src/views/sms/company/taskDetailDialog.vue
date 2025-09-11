<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加短信任务' : '修改短信任务'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="企业名称">
        <div>{{ $route.query.comCompany }}</div>
      </el-form-item>

      <el-form-item label="短信名称" prop="tempName">
        <AutoComplete
          v-model="form.tempName"
          placeholder="请输入短信名称"
          :suggestionsApi="getAllTemp"
          valueKey="tempId"
          nameKey="tempName"
          @select="onSelectTemp"
          arrayKey="resultList"
        />
      </el-form-item>

      <el-form-item label="短信签名" prop="signName">
        <AutoComplete
          v-model="form.signName"
          placeholder="请输入短信签名"
          :suggestionsApi="getAllSign"
          valueKey="signId"
          nameKey="signName"
          @select="onSelectSign"
          arrayKey="resultList"
        />
      </el-form-item>

      <el-form-item label="短信类型" prop="tempType">
        <el-radio-group v-model="form.tempType" :disabled="true">
          <el-radio
            v-for="item in tempTypeOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :value="item.value"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="企业成员类型" prop="taskUserType">
        <el-radio-group v-model="form.taskUserType">
          <el-radio v-for="item in userTypeOptions" :key="item.value" :value="item.value">
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="定时时间" prop="taskTime">
        <el-time-picker
          v-model="form.taskTime"
          placeholder="请选择定时时间"
          format="HH:mm:ss"
          value-format="HH:mm:ss"
          class="width-all"
        />
      </el-form-item>

      <el-form-item label="任务状态" prop="taskStatus">
        <el-radio-group v-model="form.taskStatus">
          <el-radio
            v-for="item in taskStatusOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :value="item.value"
          >
            {{ item.label }}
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
import {
  addCompanyTask,
  updateCompanyTask,
  taskStatusOptions,
  tempTypeOptions,
  userTypeOptions
} from '@/apis/sms/company'
import { getAllTemp } from '@/apis/sms/template'
import { getAllSign } from '@/apis/sms/sign'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onSelectTemp = (val) => {
  form.value.tempId = val.tempId
  form.value.tempName = val.tempName
  form.value.signId = val.signId
  form.value.signName = val.signName
  form.value.tempType = val.tempType
}

const onSelectSign = (val) => {
  form.value.signId = val.signId
  form.value.signName = val.signName
}

const rules = ref({
  tempName: [
    {
      required: true,
      message: '请输入短信名称',
      trigger: 'blur'
    }
  ],
  signName: [
    {
      required: true,
      message: '请输入短信签名',
      trigger: 'blur'
    }
  ],
  taskUserType: [{ required: true, message: '请选择企业成员类型', trigger: 'change' }],
  taskTime: [{ required: true, message: '请选择定时时间', trigger: 'change' }],
  taskStatus: [{ required: true, message: '请选择任务状态', trigger: 'change' }]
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
      let func = addCompanyTask
      if (props.type === 'edit') {
        func = updateCompanyTask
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
