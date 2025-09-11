<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '申请开票' : type === 'view' ? '查看开票' : '上传发票'"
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
      :disabled="type === 'view' || type === 'open'"
    >
      <el-form-item label="发票类型" prop="billType">
        <el-radio-group v-model="form.billType">
          <el-radio :value="0">普通发票</el-radio>
          <el-radio :value="1">增值税专用发票</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="抬头类型" prop="headerType">
        <el-radio-group v-model="form.headerType">
          <el-radio :value="0">个人</el-radio>
          <el-radio :value="1">企业</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="发票抬头" prop="billHeader">
        <Input v-model="form.billHeader" placeholder="请输入发票抬头" />
      </el-form-item>

      <el-form-item label="单位税号" prop="taxNo">
        <Input v-model="form.taxNo" placeholder="请输入单位税号" />
      </el-form-item>

      <el-form-item label="公司抬头" prop="companyTitle">
        <el-select
          v-model="form.companyTitle"
          placeholder="请选择公司抬头"
          clearable
          style="width: 70%"
        >
          <el-option
            v-for="dict in companyTitleOptions"
            :key="dict.dictValue"
            :value="dict.dictLabel"
            :label="dict.dictValue"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="开户银行" prop="bankAccount">
        <Input v-model="form.bankAccount" placeholder="请输入开户银行" />
      </el-form-item>

      <el-form-item label="银行账户" prop="bankNo">
        <Input v-model="form.bankNo" placeholder="请输入银行账户" />
      </el-form-item>

      <el-form-item label="注册地址" prop="address">
        <Input v-model="form.address" placeholder="请输入注册地址" />
      </el-form-item>

      <el-form-item label="注册电话" prop="mobile">
        <Input v-model="form.mobile" placeholder="请输入注册电话" />
      </el-form-item>

      <el-form-item label="发票金额" prop="billMoney">
        <Input v-model="form.billMoney" placeholder="请输入发票金额" />
      </el-form-item>

      <el-form-item label="开票内容" prop="billContent">
        <Input v-model="form.billContent" type="textarea" placeholder="请输入开票内容" />
      </el-form-item>
    </el-form>
    <el-form ref="openFormRef" :model="openForm" label-width="120px" v-if="type !== 'add'">
      <el-form-item label="上传发票" prop="billImgList">
        <UploadList v-model="form.billImgList" ref="billImgListRef" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { watchEffect, ref } from 'vue'
import { listBill, applyBill, getBillInfo, deleteBill, makeOutBill } from '@/apis/project/bill'
import { ElMessage } from 'element-plus'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  billType: [{ required: true, message: '请选择发票类型', trigger: 'change' }],
  headerType: [{ required: true, message: '请选择抬头类型', trigger: 'change' }],
  billHeader: [{ required: true, message: '发票抬头不能为空', trigger: 'blur' }],
  taxNo: [{ required: true, message: '单位税号不能为空', trigger: 'blur' }],
  companyTitle: [{ required: true, message: '请选择公司抬头', trigger: 'change' }],
  billMoney: [{ required: true, message: '发票金额不能为空', trigger: 'blur' }]
})
const companyTitleOptions = [
  {
    dictValue: 0,
    dictLabel: '甲礼（上海）电子商务有限公司'
  },
  {
    dictValue: 1,
    dictLabel: '上海华丰教育科技合伙企业（有限合伙）'
  },
  {
    dictValue: 2,
    dictLabel: '上海御昌贸易有限公司'
  },
  {
    dictValue: 3,
    dictLabel: '慧云招标服务（上海）中心（有限合伙）'
  },
  {
    dictValue: 4,
    dictLabel: '上海福云供应链管理有限责任公司'
  }
]
const formRef = ref()
const openFormRef = ref()
let form = ref(props.data)
const openForm = ref(props.data)
const loading = ref(false)

const billImgListRef = ref()
watchEffect(() => {
  if (props.data.billImgList) {
    billImgListRef.value?.setFileList(props.printInfo.billImgList)
  }
})
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  if (type === 'open') {
    openFormRef.value.validate((valid) => {
      if (valid) {
        loading.value = true
        makeOutBill(openForm.value).then((response) => {
          loading.value = false
          if (response.resCode == '200') {
            close()
            ElMessage.success('开票成功')
            emit('onRefresh')
          }
        })
      }
    })
  }
  if (type === 'add') {
    formRef.value.validate((valid) => {
      if (valid) {
        loading.value = true

        applyBill(form.value).then((response) => {
          loading.value = false
          if (response.resCode == '200') {
            close()
            ElMessage.success('申请成功')
            emit('onRefresh')
          }
        })
      }
    })
  }
}
</script>
