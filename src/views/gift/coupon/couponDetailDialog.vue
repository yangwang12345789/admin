<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加礼券商城' : '修改礼券商城'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="商城名称" prop="mallName">
        <Input v-model="form.mallName" placeholder="请输入商城名称" />
      </el-form-item>

      <el-form-item label="商城类型" prop="mallType">
        <el-radio-group v-model="form.mallType" :disabled="type !== 'add'">
          <el-radio
            v-for="item in mallTypeOptions.filter((item) =>
              type === 'add' ? [3, 4].includes(item.value) : item.value !== ''
            )"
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
import { addMall, updateMall, mallTypeOptions } from '@/apis/gift/coupon'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({})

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
      let func = addMall
      if (props.type === 'edit') {
        func = updateMall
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
