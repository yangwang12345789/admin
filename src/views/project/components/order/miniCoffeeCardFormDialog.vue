<template>
  <el-dialog
    :align-center="true"
    title="生成卡券"
    :model-value="modelValue"
    width="800px"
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
        <Input v-model="form.cardTempName" :disabled="true" placeholder="请输入卡券名称" />
      </el-form-item>

      <el-form-item label="项目编号" prop="projectNo">
        <Input v-model="form.projectNo" :disabled="true" placeholder="请输入项目编号" />
      </el-form-item>

      <el-form-item label="卡券面值" prop="cardPrice">
        <Input v-model="form.cardPrice" :disabled="true" placeholder="请输入卡券面值" />
      </el-form-item>

      <el-form-item label="生成数量" prop="generateNum">
        <Input v-model="form.generateNum" :disabled="true" placeholder="请输入生成数量" />
      </el-form-item>

      <el-form-item label="价格显示状态" prop="goodsPriceShowStatus">
        <el-radio-group v-model="form.goodsPriceShowStatus">
          <el-radio :value="1">不显示</el-radio>
          <el-radio :value="0">显示</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="有效日期" prop="limitTime">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          placeholder="选择有效日期"
          :default-time="getDefaultTime()"
          style="width: 100%"
        />
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { coffeeCardGenerateCardInfo } from '@/apis/project/order'
import { ElMessage } from 'element-plus'
import { getDefaultTime } from '@/utils'

const props = defineProps(['modelValue', 'type', 'data'])
const emit = defineEmits(['update:modelValue', 'close', 'onRefresh'])
const rules = ref({
  cardTempName: [{ required: true, message: '卡券名称不能为空', trigger: 'blur' }],
  projectNo: [{ required: true, message: '项目编号不能为空', trigger: 'blur' }],
  cardPrice: [{ required: true, message: '卡券标题不能为空', trigger: 'blur' }],
  generateNum: [{ required: true, message: '生成数量不能为空', trigger: 'blur' }],
  limitTime: [{ required: true, message: '有效日期不能为空', trigger: 'blur' }]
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

      coffeeCardGenerateCardInfo(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()

          ElMessage.success('生成卡券成功')
          emit('close')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
