<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加电子券模版' : '修改电子券模版'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="电子券名称" prop="cardName">
        <Input v-model="form.cardName" placeholder="请输入电子券名称" />
      </el-form-item>
      <el-form-item label="电子券类型">
        <el-select v-model="form.cardType" placeholder="请选择电子券类型" style="width: 100%">
          <el-option
            v-for="dict in cardTypeOptions.filter((item) => item.value !== '')"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="金额" prop="cardPrice">
        <Input
          v-model="form.cardPrice"
          @input="
            numberFn({
              data: form,
              name: `cardPrice`
            })
          "
          placeholder="请输入金额"
        />
      </el-form-item>

      <el-form-item label="备注" prop="cardRemark">
        <Input
          v-model="form.cardRemark"
          type="textarea"
          :rows="6"
          :maxlength="500"
          placeholder="请输入备注，500字以内"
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
import { addCardTemp, updateCardTemp, cardTypeOptions } from '@/apis/goods/cardTemp'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  cardName: [{ required: true, message: '模板名称不能为空', trigger: 'blur' }],
  cardPrice: [{ required: true, message: '金额不能为空', trigger: 'blur' }],
  cardType: [{ required: true, message: '电子券类型不能为空', trigger: 'change' }]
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
      let func = addCardTemp
      if (props.type === 'edit') {
        func = updateCardTemp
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
