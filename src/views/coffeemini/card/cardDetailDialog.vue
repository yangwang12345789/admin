<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加卡券' : type === 'edit' ? '修改卡券' : '查看'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      :disabled="type === 'view'"
    >
      <el-form-item label="卡券名称" prop="cardTempName">
        <Input v-model="form.cardTempName" placeholder="请输入卡券名称" />
      </el-form-item>

      <el-form-item label="项目编号" prop="projectNo">
        <Input v-model="form.projectNo" :disabled="true" placeholder="请输入项目编号" />
      </el-form-item>

      <el-form-item label="卡券类型" prop="cardType">
        <el-radio-group v-model="form.cardType" :disabled="true">
          <el-radio
            v-for="item in coffeeCardTypeOptions.filter((item) => item.value !== '')"
            :label="item.label"
            :value="item.value"
            :key="item.value"
          />
        </el-radio-group>
      </el-form-item>

      <template v-if="form.cardType == 0">
        <el-form-item label="商品信息" prop="goodsNoAndGoodsName">
          <Input v-model="form.goodsNoAndGoodsName" :disabled="true" placeholder="请输入商品信息" />
        </el-form-item>
      </template>

      <el-form-item label="价格显示状态" prop="goodsPriceShowStatus">
        <el-radio-group v-model="form.goodsPriceShowStatus">
          <el-radio :value="1">不显示</el-radio>
          <el-radio :value="0">显示</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { updateCardTemp, coffeeCardTypeOptions } from '@/apis/coffeemini/card'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  cardTempName: [{ required: true, message: '卡券名称不能为空', trigger: 'blur' }],
  projectNo: [{ required: true, message: '项目编号不能为空', trigger: 'blur' }]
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

      updateCardTemp(form.value).then((response) => {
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
