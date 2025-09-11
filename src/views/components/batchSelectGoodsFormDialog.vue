<template>
  <el-dialog
    :align-center="true"
    title="批量新增商品"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item
        ref="categoryValue"
        label="商品分类"
        class="input-required"
        prop="categoryValue"
      >
        <el-cascader
          v-model="form.categoryValue"
          style="width: 100%"
          :options="categoryOptions"
          :props="categoryProps"
          @change="handleCategoryChange"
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
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getTreeCategoryList } from '@/apis/coffeemini/category'

const categoryProps = {
  value: 'miniCid',
  label: 'name'
}
const props = defineProps(['modelValue', 'formData', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const validateEmpty = (rule, value, callback) => {
  if (Array.isArray(value) && value[0] === 0) {
    callback(new Error('请选择商品分类'))
  } else {
    callback()
  }
}
const rules = ref({
  categoryValue: [
    { required: true, message: '请选择商品分类', trigger: 'change' },
    { validator: validateEmpty, trigger: 'change' }
  ]
})
const formRef = ref()
let form = ref({})
const loading = ref(false)

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      const updateData = {
        ...props.formData,
        ...form.value
      }
      props.submitApi(updateData).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('添加成功')
          emit('onRefresh')
        }
      })
    }
  })
}
const handleCategoryChange = (value) => {
  if (value.length == 2) {
    form.value.miniCidOne = value[0]
    form.value.miniCidTwo = value[1]
  }
}

const categoryOptions = ref([])
onMounted(() => {
  getTreeCategoryList().then((response) => {
    categoryOptions.value = response.data
  })
})
</script>
