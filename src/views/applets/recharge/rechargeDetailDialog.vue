<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加充值卡模板' : '修改充值卡模板'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="充值卡名称" prop="rechargeTempName">
        <Input v-model="form.rechargeTempName" placeholder="请输入充值卡名称" />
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

      <el-form-item label="充值卡金额" prop="cardPrice">
        <Input
          v-model="form.cardPrice"
          :disabled="form.rechargeTempId ? true : false"
          placeholder="请输入充值卡金额"
          @input="
            numberFn({
              data: form,
              name: `cardPrice`
            })
          "
        />
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" placeholder="请输入备注" />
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
import { addRecharge, updateRecharge } from '@/apis/applets/recharge'
import { getByProjectNo } from '@/apis/canteen/client'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])

const onSelect = (val) => {
  form.value.projectNo = val.projectNo
  form.value.projectId = val.projectId
}

const rules = ref({
  rechargeTempName: [{ required: true, message: '充值卡名称不能为空', trigger: 'blur' }],
  projectNo: [
    {
      required: true,
      message: '请选择项目编号',
      trigger: 'blur'
    }
  ],
  cardPrice: [{ required: true, message: '充值卡金额不能为空', trigger: 'blur' }]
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
      let func = addRecharge
      if (props.type === 'edit') {
        func = updateRecharge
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
