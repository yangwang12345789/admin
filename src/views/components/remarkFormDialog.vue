<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    title="批量备注"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="60px">
      <el-form-item label="备注" prop="cardRemark">
        <Input v-model="form.cardRemark" type="textarea" placeholder="请输入备注" />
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
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'submitApi', 'remarkStr'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  cardRemark: [{ required: true, message: '备注不能为空', trigger: 'blur' }]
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

      const { cardRemark, ...formData } = form.value
      props
        .submitApi({
          ...formData,
          [props.remarkStr || 'cardRemark']: cardRemark
        })
        .then((response) => {
          loading.value = false
          if (response.resCode == '200') {
            close()
            ElMessage.success('备注成功')
            emit('onRefresh')
          }
        })
    }
  })
}
</script>
