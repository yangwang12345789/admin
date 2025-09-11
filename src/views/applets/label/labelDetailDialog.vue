<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加标签' : '修改标签'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="标签名称" prop="labelName">
        <Input v-model="form.labelName" placeholder="请输入标签名称" />
      </el-form-item>
      <el-form-item label="排序" prop="sort" class="input-required">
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
      <el-form-item label="标签图标" prop="labelImg" class="input-required">
        <UploadPreviewButton
          v-model="form.labelImg"
          tips="标签图标尺寸为宽48*高48(像素)"
          @onSuccess="onValidate('labelImg')"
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
import { onMounted, reactive, ref } from 'vue'
import { addLabel, updateLabel } from '@/apis/applets/label'
import { ElMessage } from 'element-plus'
import { getDeptAll } from '@/apis/system/dept'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  labelName: [{ required: true, message: '标签名称不能为空', trigger: 'blur' }],
  labelImg: [{ required: true, message: '标签图标不能为空', trigger: 'change' }]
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
      let func = addLabel
      if (props.type === 'edit') {
        func = updateLabel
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
