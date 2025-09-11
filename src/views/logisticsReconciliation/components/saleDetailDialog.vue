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
      <el-form-item label="销售渠道" prop="channel">
        <Input v-model="form.channel" placeholder="请输入销售渠道" clearable />
      </el-form-item>
      <el-form-item label="客户名称" prop="clientName">
        <Input v-model="form.clientName" placeholder="请输入客户名称" clearable />
      </el-form-item>
      <el-form-item label="订单编号" prop="jkyOrderNo">
        <Input v-model="form.jkyOrderNo" placeholder="请输入订单编号" clearable />
      </el-form-item>
      <el-form-item label="订单时间" prop="orderTime">
        <el-date-picker
          v-model="form.orderTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="选择订单时间"
          clearable
          style="width: 100%"
        />
      </el-form-item>
      <el-form-item label="业务员" prop="salesName">
        <Input v-model="form.salesName" placeholder="请输入业务员" clearable />
      </el-form-item>
      <el-form-item label="物流单号" prop="sendNo">
        <Input v-model="form.sendNo" placeholder="请输入物流单号" clearable /> </el-form-item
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
import { saveJkyOrder, updateJkyOrder } from '@/apis/logisticsReconciliation/index'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  channel: [{ required: true, message: '销售渠道不能为空', trigger: 'blur' }],
  clientName: [{ required: true, message: '客户名称不能为空', trigger: 'blur' }],
  jkyOrderNo: [{ required: true, message: '订单编号不能为空', trigger: 'blur' }],
  orderTime: [{ required: true, message: '订单时间不能为空', trigger: 'change' }],
  salesName: [{ required: true, message: '业务员不能为空', trigger: 'blur' }],
  sendNo: [{ required: true, message: '物流单号不能为空', trigger: 'blur' }]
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
      let func = saveJkyOrder
      if (props.type === 'edit') {
        func = updateJkyOrder
      }
      func({
        ...form.value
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
