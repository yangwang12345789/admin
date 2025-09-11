<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">{{ title }}</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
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
          placeholder="最多可生成3000个"
        />
      </el-form-item>
      <!-- 
      <el-form-item
        label="有效日期"
        prop="limitTime"
        :rules="[{ required: true, message: '有效日期不能为空', trigger: 'blur' }] "
      >
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :default-time="getDefaultTime()"
          placeholder="选择有效日期"
          class="width-all"
        />
      </el-form-item> -->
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
import { editCardTempDate } from '@/apis/gift/giftCard'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getDefaultTime } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'title', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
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
      let func = props.submitApi ? props.submitApi : editCardTempDate
      loading.value = true
      func(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('生成礼物卡成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
