<template>
  <el-dialog
    :align-center="true"
    title="收款信息"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-row>
        <el-col :span="16">
          <el-form-item label="项目名称" prop="projectName">
            <Input v-model="form.projectName" placeholder="请输入项目名称" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目编号" prop="projectNo">
            <Input v-model="form.projectNo" placeholder="请输入项目编号" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目总金额" prop="projectMoney">
            <Input v-model="form.projectMoney" placeholder="请输入项目总金额" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="已收金额" prop="projectReceipt">
            <Input v-model="form.projectReceipt" placeholder="请输入已收金额" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="未收金额" prop="waitReceiptPrice">
            <Input v-model="form.waitReceiptPrice" placeholder="请输入未收金额" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="8" v-show="type === 'edit'">
          <el-form-item label="本次收款金额" prop="receiptMoney">
            <Input
              v-model="form.receiptMoney"
              @input="
                numberFn({
                  data: form,
                  name: `receiptMoney`
                })
              "
              placeholder="请输入本次收款金额"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24" v-show="type === 'edit'">
          <el-form-item label="收款时间" prop="receiptTime">
            <el-date-picker
              v-model="form.receiptTime"
              type="datetime"
              placeholder="选择收款时间"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
            >
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="24" v-show="type === 'edit'">
          <el-form-item label="收款凭证" prop="receiptUrl">
            <UploadPreviewButton v-model="form.receiptUrl" />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <el-table v-loading="loading" :data="form.receiptList" :border="true">
      <el-table-column prop="createName" label="收款人名称" align="center" />
      <el-table-column prop="receiptMoney" label="收款金额" align="center" />
      <el-table-column label="收款凭证" align="center" width="120">
        <template #default="scope">
          <el-image
            :preview-teleported="true"
            v-show="scope.row.receiptUrl"
            style="width: 80px; height: 80px"
            :src="scope.row.receiptUrl"
            :preview-src-list="[scope.row.receiptUrl]"
          />
        </template>
      </el-table-column>
      <el-table-column prop="receiptTime" label="收款时间" align="center" />
      <el-table-column prop="createTime" label="操作时间" align="center" />
    </el-table>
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
import { ElMessage, ElMessageBox } from 'element-plus'
import { saveProjectReceipt } from '@/apis/project/order'

import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  receiptMoney: [{ required: true, message: '请输入收款金额', trigger: 'blur' }],
  receiptTime: [{ required: true, message: '请选择收款时间', trigger: 'change' }]
})
const formRef = ref()
let form = ref(props.data)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const loading = ref(false)
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      saveProjectReceipt(form.value).then((response) => {
        loading.value = false
        if (response.resCode === '200') {
          ElMessage.success('收款成功')
          close()
          emit('onRefresh')
        }
      })
    }
  })
}
const onRefresh = () => {
  close()
  emit('onRefresh')
}
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.log {
  background-color: #f5f7fa;
  border: 1px solid #dfe4ed;
  color: #303030;
  padding: 5px 15px;
  display: block;
  line-height: 1.5;
  border-radius: 4px;
  white-space: pre-wrap;
  min-height: 70px;
}
</style>
