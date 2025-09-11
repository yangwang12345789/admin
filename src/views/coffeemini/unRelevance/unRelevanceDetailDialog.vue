<template>
  <el-dialog
    :align-center="true"
    :title="type === 'view' ? '新增未关联礼券' : '编辑未关联礼券'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="生成数量" prop="generateNum">
        <Input
          v-model="form.generateNum"
          @input="
            numberFn({
              data: form,
              name: `generateNum`
            })
          "
          placeholder="请输入生成数量"
        />
      </el-form-item>

      <el-form-item label="卡券面值" prop="cardPrice">
        <Input
          v-model="form.cardPrice"
          @input="
            numberFn({
              data: form,
              name: `cardPrice`
            })
          "
          placeholder="请输入卡券面值"
        />
      </el-form-item>

      <el-form-item label="卡券类型" prop="cardType">
        <el-select
          v-model="form.cardType"
          placeholder="请选择卡券类型"
          clearable
          style="width: 100%"
        >
          <el-option
            v-for="item in coffeeCardTypeOptions.filter((item) => item.value !== '')"
            :label="item.label"
            :value="item.value"
            :key="item.value"
          />
        </el-select>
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
import { addUnRelevanceCard } from '@/apis/coffeemini/unRelevance'
import { coffeeCardTypeOptions } from '@/apis/coffeemini/card'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  generateNum: [{ required: true, message: '生成数量不能为空', trigger: 'blur' }],
  cardPrice: [{ required: true, message: '卡券面值不能为空', trigger: 'blur' }],
  cardType: [{ required: true, message: '请选择卡券类型', trigger: 'change' }]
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

      let func = addUnRelevanceCard
      if (props.type === 'edit') {
      }
      func(form.value).then((response) => {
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
