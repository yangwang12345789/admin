<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '新增' : '编辑'"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="物流单号" prop="sendNo">
        <Input v-model="form.sendNo" placeholder="请输入物流单号" clearable />
      </el-form-item>
      <el-form-item label="物流名称" prop="sendName">
        <Input v-model="form.sendName" placeholder="请输入物流名称" clearable />
      </el-form-item>
      <el-form-item label="物流费用" prop="sendMoney">
        <Input
          v-model="form.sendMoney"
          placeholder="请输入物流费用"
          clearable
          @input="
            numberFn({
              data: form,
              name: `sendMoney`
            })
          "
        />
      </el-form-item>
      <el-form-item label="发货时间" prop="sendTime">
        <el-date-picker
          v-model="form.sendTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="选择发货时间"
          clearable
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="物流对账时间" prop="billingTime">
        <el-date-picker
          v-model="form.billingTime"
          type="date"
          format="YYYY-MM-DD"
          value-format="YYYY-MM-DD"
          placeholder="选择物流对账时间"
          clearable
          style="width: 100%"
        /> </el-form-item
    ></el-form>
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
import { saveLogistics, updateLogistics } from '@/apis/logisticsReconciliation/index'
import { ElMessage } from 'element-plus'
import { outputDateAppendHSM } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  sendNo: [{ required: true, message: '物流单号不能为空', trigger: 'blur' }],
  sendName: [{ required: true, message: '物流名称不能为空', trigger: 'blur' }],
  sendMoney: [{ required: true, message: '物流费用不能为空', trigger: 'blur' }],
  sendTime: [{ required: true, message: '发货时间不能为空', trigger: 'change' }],
  billingTime: [{ required: true, message: '物流对账时间不能为空', trigger: 'change' }]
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
      let func = saveLogistics
      if (props.type === 'edit') {
        func = updateLogistics
      }
      const billingTime = outputDateAppendHSM(form.value.billingTime)
      func({
        ...form.value,
        billingTime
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
