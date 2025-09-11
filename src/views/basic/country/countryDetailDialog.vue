<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加国家' : type === 'view' ? '查看国家' : '修改国家'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="国家中文名称" prop="zhCountryName">
        <Input v-model="form.zhCountryName" placeholder="请输入国家中文名称" />
      </el-form-item>

      <el-form-item label="国家英文名称" prop="enCountryName">
        <Input v-model="form.enCountryName" placeholder="请输入国家英文名称" />
      </el-form-item>

      <el-form-item label="排序" prop="sort" class="input-required">
        <Input
          v-model="form.sort"
          @input="
            numberFn({
              data: form,
              name: `sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
        />
      </el-form-item>

      <el-form-item label="国家图片" prop="countryDetailImg">
        <UploadPreviewButton
          v-model="form.countryDetailImg"
          tips="国家图片尺寸为宽196*高196(像素)"
          @onSuccess="onValidate('countryDetailImg')"
        />
      </el-form-item>

      <el-form-item label="首页国家图片" prop="countryImg">
        <UploadPreviewButton v-model="form.countryImg" tips="首页国家图片尺寸为宽192*高264(像素)" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { addCountry, updateCountry } from '@/apis/applets/country'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  zhCountryName: [{ required: true, message: '国家中文名称不能为空', trigger: 'blur' }],
  enCountryName: [{ required: true, message: '国家英文名称不能为空', trigger: 'blur' }],
  countryDetailImg: [{ required: true, message: '请选择国家图片', trigger: 'change' }]
})
const onValidate = (name) => {
  formRef.value.validateField(name)
}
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
      let func = addCountry
      if (props.type === 'edit') {
        func = updateCountry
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
