<template>
  <el-dialog
    :align-center="true"
    :title="type === 'view' ? '记录查看' : '备注记录'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <div v-hasPermi="['order:afterSale:remarkEdit']">
        <el-form-item label="售后状态" prop="afterSalesStatus">
          <el-radio-group v-model="form.afterSalesStatus">
            <el-radio
              v-for="item in afterSalesStatusOptions.filter((item) => item.value !== '')"
              :key="item.value"
              :value="item.value"
              >{{ item.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <el-form-item label="售后类别" prop="afterSalesType" class="input-required">
          <el-radio-group v-model="form.afterSalesType" @change="onChangeAfterType">
            <el-radio
              v-for="item in afterTypeOptions.filter((item) => item.value !== '')"
              :key="item.value"
              :value="item.value"
              >{{ item.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
        <el-form-item label="售后类型" prop="afterSalesContent" class="input-required">
          <el-select v-model="form.afterSalesContent" placeholder="请选择售后类型" clearable>
            <el-option
              v-for="dict in afterSalesOptions"
              :key="dict.value"
              :label="dict.label"
              :value="dict.label"
            />
          </el-select>
        </el-form-item>

        <el-form-item label="内容" prop="afterSalesDetail">
          <Input
            v-model="form.afterSalesDetail"
            type="textarea"
            :rows="4"
            placeholder="请输入内容"
          />
        </el-form-item>
      </div>
      <div class="order_detail_card order_detail_card2">
        <div v-if="data.afterSalesDetailList.length > 0">
          <div v-for="(item, index) in data.afterSalesDetailList" :key="index" class="remark_list">
            <p><span>内容：</span>{{ item.afterSalesDetail }}</p>
            <p><span>记录时间：</span>{{ item.createTime }}</p>
            <p><span>记录人：</span>{{ item.createBy }}</p>
          </div>
        </div>
        <div v-else style="padding: 20px">暂无备注</div>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button
          v-hasPermi="['order:afterSale:remarkEdit']"
          type="primary"
          :loading="loading"
          @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { saveAfterSalesDetail, queryAfterSalesDetailList } from '@/apis/order/afterSale'
import { afterSalesStatusOptions, afterTypeOptions } from '@/apis/order/order'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  afterSalesStatus: [{ required: true, message: '请选择售后状态', trigger: 'change' }],
  afterSalesType: [{ required: true, message: '请选择售后类别', trigger: 'change' }],
  afterSalesContent: [{ required: true, message: '请选择售后类型', trigger: 'change' }],
  afterSalesDetail: [{ required: true, message: '请输入售后内容', trigger: 'blur' }]
})
const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const afterSalesOptions = ref([])
const getAfterSaleTypeData = (v) => {
  queryAfterSalesDetailList(v).then((response) => {
    const _options = response.data.map((item) => ({
      label: item.afterSalesContent,
      value: item.id
    }))

    afterSalesOptions.value = _options
  })
}

const onChangeAfterType = (v) => {
  getAfterSaleTypeData(v)
}
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      saveAfterSalesDetail(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('提交成功')
          emit('onRefresh')
        }
      })
    }
  })
}

onMounted(() => {
  if (props.data?.afterSalesType) {
    onChangeAfterType(props.data?.afterSalesType)
  }
})
</script>
<style lang="scss" scoped>
.remark_list {
  border: solid 1px #ccc;
  margin-bottom: 10px;
  padding: 0 16px;
  border-radius: 4px;
}
</style>
