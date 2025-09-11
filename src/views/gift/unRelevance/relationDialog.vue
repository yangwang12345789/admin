<template>
  <el-dialog
    :align-center="true"
    title="关联模板"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="150px">
      <el-form-item label="关联礼券名称" prop="boxShowName">
        <AutoComplete
          v-model="form.boxShowName"
          placeholder="请输入关联礼券名称"
          :suggestionsApi="unRelevanceByName"
          valueKey="boxTempId"
          nameKey="boxShowName"
          @select="onSelect"
          arrayKey="boxTempList"
        />
      </el-form-item>

      <el-form-item label="礼券金额" prop="boxPrice">
        <Input
          v-model="form.boxPrice"
          @input="
            numberFn({
              data: form,
              name: 'boxPrice'
            })
          "
          placeholder="请输入礼券金额"
        />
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
import { unRelevanceReleTemp, unRelevanceByName } from '@/apis/gift/unRelevance'
import { ElMessage } from 'element-plus'
import { getDefaultTime } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onSelect = (val) => {
  form.value.boxTempId = val.boxTempId
  form.value.boxShowName = val.boxShowName
}
const rules = ref({
  boxPrice: [{ required: true, message: '礼券金额不能为空', trigger: 'blur' }],
  limitTime: [{ required: true, message: '有效日期不能为空', trigger: 'blur' }],
  boxShowName: [
    {
      required: true,
      message: '请选择有效的关联礼券名称',
      trigger: 'blur'
    }
  ]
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

      unRelevanceReleTemp(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('新增成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
