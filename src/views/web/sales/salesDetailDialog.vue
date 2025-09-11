<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加销售' : '修改销售'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="销售名称" prop="userId">
        <el-select
          v-model="form.userId"
          placeholder="请选择销售名称"
          @change="changeSales"
          clearable
          size="small"
          style="width: 100%"
        >
          <el-option
            v-for="dict in salesOptions"
            :key="dict.userId"
            :label="dict.salesName"
            :value="dict.userId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="销售语录" prop="salesSaying">
        <Input v-model="form.salesSaying" type="textarea" placeholder="请输入销售语录" />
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

      <el-form-item label="图片" prop="salesUrl">
        <UploadPreviewButton v-model="form.salesUrl" @onSuccess="onValidate('salesUrl')" />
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
import {
  listSales,
  getSalesInfo,
  addSales,
  updateSales,
  delSales,
  getAllSales
} from '@/apis/web/web'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  userId: [{ required: true, message: '请选择销售名称', trigger: 'change' }],
  salesSaying: [{ required: true, message: '请输入销售语录', trigger: 'blur' }],
  sort: [{ required: true, message: '请输入排序号', trigger: 'blur' }],
  salesUrl: [{ required: true, message: '请上传图片', trigger: 'change' }]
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
      let func = addSales
      if (props.type === 'edit') {
        func = updateSales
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
const salesOptions = ref([])
const getSalesList = () => {
  getAllSales().then((response) => {
    if (response.resCode === '200') {
      salesOptions.value = response.data.salesList
    }
  })
}
const changeSales = (val) => {
  salesOptions.value.forEach((item) => {
    if (item.userId === val) {
      form.value.salesName = item.salesName
    }
  })
}
onMounted(() => {
  getSalesList()
})
</script>
