<template>
  <el-dialog
    :align-center="true"
    title="批量新增商品"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <batchSelectGoodsTable v-model="form.goodsList" />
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
import batchSelectGoodsTable from './batchSelectGoodsTable.vue'
const props = defineProps(['modelValue', 'formData', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({})
const formRef = ref()
let form = ref({
  goodsList: props.formData.goodsList
})

const loading = ref(false)

const handleImproveInfo = (row) => {
  emit('handleImproveInfo', row)
}
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  console.log('>>> submit', form.value)
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      const updateData = {
        mallId: props.formData.mallId,
        goodsList: form.value.goodsList.map((item) => ({
          goodsId: item.goodsId,
          mallGoodsPrice: item.goodsSellPrice,
          distributorCostPrice: item.distributorCostPrice,
          sort: item.sort
        }))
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
</script>
