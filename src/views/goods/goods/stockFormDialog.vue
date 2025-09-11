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
        <span class="title">修改库存</span>
        <span class="subtitle">{{ data.goodsName }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-table :data="form.goodsSkuList" stripe tooltip-effect="dark" :border="true">
        <el-table-column label="规格">
          <template #default="scope">
            <span>{{ scope.row.cateVals }}</span>
          </template>
        </el-table-column>
        <el-table-column label="库存">
          <template #default="scope">
            <Input
              v-model="scope.row.currentStock"
              @input="
                numberFn({
                  data: form,
                  name: `goodsSkuList[${scope.$index}].currentStock`,
                  isInt: true
                })
              "
            />
          </template>
        </el-table-column>
      </el-table>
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
import { updateStock } from '@/apis/goods/goods'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({})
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

      updateStock(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
