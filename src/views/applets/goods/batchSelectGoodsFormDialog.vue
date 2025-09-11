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
      <el-form-item label="筛选标签" prop="labelIds" class="input-required">
        <el-checkbox-group v-model="form.labelIds">
          <el-checkbox
            v-for="dict in labelListOptions"
            :key="dict.labelId"
            :label="dict.labelId"
            :value="dict.labelId"
            >{{ dict.labelName }}</el-checkbox
          >
        </el-checkbox-group>
      </el-form-item>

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
import { batchConnectGoods } from '@/apis/applets/goods'
import { getLabelList } from '@/apis/applets/label'
import { getTreeCategoryList } from '@/apis/applets/category'

import { useRouter } from 'vue-router'
const categoryProps = {
  value: 'miniCid',
  label: 'name'
}
const props = defineProps(['modelValue', 'ids'])
const emit = defineEmits(['update:modelValue'])
const router = useRouter()

const validateEmpty = (rule, value, callback) => {
  if (Array.isArray(value) && value[0] === 0) {
    callback(new Error('请选择商品分类'))
  } else {
    callback()
  }
}
const rules = ref({
  labelIds: [{ required: true, message: '请选择筛选标签', trigger: 'change' }],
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
        ...form.value,
        goodsIds: props.ids,
        labelIds: form.value.labelIds.sort().toString()
      }
      batchConnectGoods(updateData).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          router.go(-1)
        }
      })
    }
  })
}
const handleCategoryChange = (value) => {
  if (value.length == 2) {
    form.value.miniOneCid = value[0]
    form.value.miniTwoCid = value[1]
  }
}

const categoryOptions = ref([])
const labelListOptions = ref([])
onMounted(() => {
  getTreeCategoryList().then((response) => {
    categoryOptions.value = response.data
  })

  getLabelList().then((response) => {
    labelListOptions.value = response.data
  })
})
</script>
