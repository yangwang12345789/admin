<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加banner' : '修改banner'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="项目类型" prop="location">
        <el-radio-group v-model="form.location">
          <el-radio
            v-for="dict in locationOptions.filter((item) => item.value !== '')"
            :key="dict.value"
            :value="dict.value"
            >{{ dict.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="排序" prop="sort">
        <Input
          @input="
            numberFn({
              data: form,
              name: `sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          v-model="form.sort"
        />
      </el-form-item>

      <el-form-item label="banner图片" prop="webImg">
        <UploadPreviewButton v-model="form.webImg" @onSuccess="onValidate('webImg')" />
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
import { addBanner, updateBanner, locationOptions } from '@/apis/web/web'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  location: [{ required: true, message: '请选择banner位置', trigger: 'change' }],
  sort: [{ required: true, message: '请输入排序号', trigger: 'blur' }],
  webImg: [{ required: true, message: '请上传图片', trigger: 'change' }]
})

const formRef = ref()
let form = ref(
  Object.assign(
    {
      location: 1
    },
    props.data
  )
)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addBanner
      if (props.type === 'edit') {
        func = updateBanner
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
