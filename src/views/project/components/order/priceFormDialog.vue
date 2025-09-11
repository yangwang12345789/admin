<template>
  <el-dialog
    :align-center="true"
    title="修改供货价"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-row>
        <el-col :span="24">
          <el-table
            :data="form.goodsDataDTOList"
            stripe
            tooltip-effect="dark"
            style="width: 100%; margin: 1% 0"
            :border="true"
          >
            <el-table-column label="商品名称">
              <template #default="scope">
                <span>{{ scope.row.goodsName }}</span>
              </template>
            </el-table-column>
            <el-table-column label="商品供货价">
              <template #default="scope">
                <span>{{ scope.row.goodsInPrice }}</span>
              </template>
            </el-table-column>
            <el-table-column label="最新供货价">
              <template #default="scope">
                <Input v-model="scope.row.latestGoodsInPrice" />
              </template>
            </el-table-column>
          </el-table>
        </el-col>
      </el-row>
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
import { updateLatestInPrice } from '@/apis/project/order'
import { ElMessage } from 'element-plus'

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

      updateLatestInPrice(form.value).then((response) => {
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
