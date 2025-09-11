<template>
  <el-dialog
    :align-center="true"
    title="生成防伪码"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="业务名称" prop="businessName">
        <Input v-model="form.businessName" placeholder="请输入业务名称" />
      </el-form-item>
      <el-form-item label="生成数量" prop="generateNum">
        <Input
          v-model="form.generateNum"
          @input="
            numberFn({
              data: form,
              name: `generateNum`,
              isInt: true
            })
          "
          placeholder="请输入生成数量"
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
import { generateSecurityCode } from '@/apis/coffeemini/securityCode'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  businessName: [{ required: true, message: '业务名称不能为空', trigger: 'blur' }],
  generateNum: [{ required: true, message: '生成数量不能为空', trigger: 'blur' }]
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

      generateSecurityCode(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('生成成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
