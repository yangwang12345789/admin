<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加电子券' : '修改电子券'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="卡号" prop="cardNo">
        <Input v-model="form.cardNo" placeholder="请输入卡号" />
      </el-form-item>

      <el-form-item label="卡密" prop="cardPwd">
        <Input v-model="form.cardPwd" placeholder="请输入卡密" />
      </el-form-item>

      <el-form-item label="有效日期" prop="limitTime">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="选择有效日期"
          :default-time="getDefaultTime()"
          style="width: 100%"
        />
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
import { addCard, updateCard } from '@/apis/goods/cardTemp'
import { ElMessage } from 'element-plus'
import { getDefaultTime } from '@/utils'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  cardNo: [{ required: true, message: '卡券不能为空', trigger: 'blur' }],
  cardPwd: [{ required: true, message: '卡密不能为空', trigger: 'blur' }],
  limitTime: [{ required: true, message: '有效日期不能为空', trigger: 'change' }]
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
      let func = addCard
      if (props.type === 'edit') {
        func = updateCard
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
