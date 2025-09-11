<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加食堂' : '修改食堂'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="食堂名称" prop="canteenName">
        <Input v-model="form.canteenName" placeholder="请输入食堂名称" />
      </el-form-item>

      <el-form-item label="食堂地址" prop="canteenAddress">
        <Input v-model="form.canteenAddress" placeholder="请输入食堂地址" />
      </el-form-item>
      <el-form-item label="食堂打卡类型" prop="canteenType">
        <el-select
          v-model="form.canteenType"
          placeholder="请选择食堂打卡类型"
          :disabled="type === 'edit'"
        >
          <el-option
            v-for="dict in canteenTypeOptions.filter((item) => item.value !== '')"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="食堂联系人" prop="canteenContacts">
        <Input v-model="form.canteenContacts" placeholder="请输入食堂联系人" />
      </el-form-item>

      <el-form-item label="食堂电话" prop="canteenMobile">
        <Input v-model="form.canteenMobile" placeholder="请输入食堂电话" />
      </el-form-item>

      <el-form-item label="食堂业务员" prop="salesman">
        <Input v-model="form.salesman" placeholder="请输入食堂业务员" />
      </el-form-item>

      <el-form-item label="项目编号" prop="projectNo">
        <AutoComplete
          v-model="form.projectNo"
          placeholder="请输入项目编号"
          :suggestionsApi="getByProjectNo"
          :hasNo="true"
          valueKey="projectNo"
          nameKey="projectName"
          @select="onSelect"
        />
      </el-form-item>

      <el-form-item label="卡券有效时长" prop="boxValidTime">
        <Input
          v-model="form.boxValidTime"
          placeholder="卡券有效时长(单位为月)"
          @input="
            numberFn({
              data: form,
              name: `boxValidTime`,
              isInt: true
            })
          "
        >
          <template #append>月</template>
        </Input>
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
  addCanteen,
  updateCanteen,
  getByProjectNo,
  canteenTypeOptions
} from '@/apis/canteen/client'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const onSelect = (val) => {
  form.value.projectNo = val.projectNo
  form.value.projectId = val.projectId
}

const rules = ref({
  canteenName: [{ required: true, message: '食堂名称不能为空', trigger: 'blur' }],
  canteenAddress: [{ required: true, message: '食堂地址不能为空', trigger: 'blur' }],
  canteenContacts: [{ required: true, message: '食堂联系人不能为空', trigger: 'blur' }],
  canteenType: [{ required: true, message: '食堂打卡类型不能为空', trigger: 'change' }],
  canteenMobile: [
    { required: true, message: '手机号不能为空', trigger: 'blur' },
    {
      validator: validatorPhone,
      message: '请输入有效的手机号',
      trigger: 'blur'
    }
  ],
  projectNo: [
    {
      required: true,
      message: '请选择项目编号',
      trigger: 'blur'
    }
  ]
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
      let func = addCanteen
      if (props.type === 'edit') {
        func = updateCanteen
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
