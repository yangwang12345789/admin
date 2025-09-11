<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">{{
          type === 'add'
            ? '添加供应商'
            : type === 'view'
              ? '查看供应商'
              : type === 'edit'
                ? '修改供应商'
                : '审核供应商'
        }}</span>
        <span class="subtitle">{{ data.supName }}</span>
      </div>
    </template>
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="180px"
      :disabled="type === 'view'"
    >
      <el-row>
        <el-col :span="24" v-show="form.supId">
          <el-form-item label="邀请采购编码" prop="inviteCode">
            <Input v-model="form.inviteCode" placeholder="请输入邀请采购编码" :disabled="true" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="公司名称" prop="supName">
            <Input v-model="form.supName" placeholder="请输入公司名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="联系人" prop="supContactName">
            <Input v-model="form.supContactName" placeholder="请输入联系人" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="邮箱" prop="supContactEmail">
            <Input v-model="form.supContactEmail" placeholder="请输入供应商邮箱" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="手机号" prop="supContactMobile">
            <Input
              v-model="form.supContactMobile"
              maxlength="11"
              placeholder="请输入供应商手机号"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="收款单位名称" prop="bankSupName">
            <Input v-model="form.bankSupName" placeholder="请输入收款单位名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="收款单位开户银行名称" prop="bankName">
            <Input v-model="form.bankName" placeholder="请输入收款单位开户银行名称" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="收款单位账号" prop="bankNo">
            <Input v-model="form.bankNo" placeholder="请输入收款单位账号" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="能否代发" class="input-required">
            <el-radio-group v-model="form.isSupportOne">
              <el-radio :value="0" label="能" />
              <el-radio :value="1" label="否" />
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="账号类型" prop="accountType">
            <el-radio-group
              v-model="form.accountType"
              :disabled="type === 'edit' || type === 'audit'"
            >
              <el-radio :value="0">商家自营</el-radio>
              <el-radio :value="1">平台代理</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="所属采购名称" prop="cgId">
            <el-select
              :disabled="type !== 'add'"
              v-model="form.cgId"
              placeholder="供应商所属采购"
              clearable
              style="width: 100%"
            >
              <el-option
                v-for="dict in cgUserOptions"
                :key="dict.cgId"
                :label="dict.cgName"
                :value="dict.cgId"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="结算类型" prop="paymentType">
            <el-radio-group v-model="form.paymentType">
              <el-radio :value="0">周结</el-radio>
              <el-radio :value="1">月结</el-radio>
              <el-radio :value="2">现结</el-radio>
              <el-radio :value="3">预付</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="账期天数" prop="paymentDay">
            <Input
              v-model="form.paymentDay"
              placeholder="请输入账期天数"
              @input="
                numberFn({
                  data: form,
                  name: `paymentDay`,
                  isInt: true
                })
              "
              style="width: 200px"
            />
            天
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="供应商等级" prop="supLevel">
            <el-radio-group v-model="form.supLevel">
              <el-radio :value="1">A</el-radio>
              <el-radio :value="2">B</el-radio>
              <el-radio :value="3">C</el-radio>
              <el-radio :value="4">D</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="24" class="flex-form-item">
          <el-form-item
            style="width: 400px"
            label="供应商合同日期"
            prop="contractStartDate"
            class="input-required"
          >
            <el-date-picker
              v-model="form.contractStartDate"
              type="date"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              placeholder="选择合同开始日期"
            />
          </el-form-item>
          <span>-</span>
          <el-form-item label="" prop="contractEndDate" label-width="0">
            <el-date-picker
              v-model="form.contractEndDate"
              type="date"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              placeholder="选择合同结束日期"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <div class="flex flex-left">
            <el-form-item label="法人身份证：" prop="legalCardA">
              <div>
                <UploadPreviewButton
                  v-model="form.legalCardA"
                  @onSuccess="onValidate('legalCardA')"
                />
              </div>
            </el-form-item>
            <el-form-item label="" prop="legalCardB" class="position" labelWidth="20px">
              <UploadPreviewButton
                v-model="form.legalCardB"
                @onSuccess="onValidate('legalCardB')"
              />
            </el-form-item>
          </div>
        </el-col>

        <el-col :span="24">
          <el-form-item label="营业许可证" prop="businessLicense">
            <UploadPreviewButton
              v-model="form.businessLicense"
              @onSuccess="onValidate('businessLicense')"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="其他资料" prop="otherFile">
            <UploadPreviewButton v-model="form.otherFile" @onSuccess="onValidate('otherFile')" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="备注" prop="remark">
            <Input v-model="form.remark" type="textarea" placeholder="请输入备注" />
          </el-form-item>
        </el-col>
        <!-- <el-col v-if="['add', 'view'].includes(type)" :span="24">
          <el-form-item label="审核备注" prop="operateRemark">
           <Input type="textarea" :disabled="type === 'view'" v-model="form.operateRemark" />
          </el-form-item>
        </el-col> -->
      </el-row>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button
          v-if="['add', 'edit'].includes(type)"
          type="primary"
          :loading="loading"
          @click="onSubmitWithValidate(type)"
          >确 定</el-button
        >
        <el-button
          v-if="['audit'].includes(type)"
          type="primary"
          :loading="loading"
          @click="onSubmitWithValidate('pass')"
          >通 过</el-button
        >
        <el-button
          v-if="['audit'].includes(type)"
          type="danger"
          plain
          :loading="refuseLoading"
          @click="onSubmit('refuse')"
          >驳 回</el-button
        >
        <el-button
          v-if="['directorAudit'].includes(type)"
          type="primary"
          :loading="loading"
          @click="onSubmitWithValidate('dirPass')"
          >通 过</el-button
        >
        <el-button
          v-if="['directorAudit'].includes(type)"
          type="danger"
          plain
          :loading="refuseLoading"
          @click="onSubmit('dirRefuse')"
          >驳 回</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import {
  updateSupplier,
  addSupplier,
  auditPassSupplier,
  auditRefuseSupplier,
  directorAuditPass,
  directorAuditRefuse
} from '@/apis/supplier/supplier'
import { ElMessage, ElMessageBox } from 'element-plus'
import { outputDateAppendHSM } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateIs0, validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'cgUserOptions'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  supName: [{ required: true, message: '公司名称不能为空', trigger: 'blur' }],
  supContactName: [{ required: true, message: '联系人不能为空', trigger: 'blur' }],
  supContactEmail: [{ required: true, message: '邮箱不能为空', trigger: 'blur' }],
  supContactMobile: [
    { required: true, message: '手机号不能为空', trigger: 'blur' },
    {
      validator: validatorPhone,
      message: '请输入有效的手机号',
      trigger: 'blur'
    }
  ],
  bankName: [{ required: true, message: '银行名称不能为空', trigger: 'blur' }],
  bankNo: [{ required: true, message: '银行卡号不能为空', trigger: 'blur' }],
  bankSupName: [{ required: true, message: '收款单位名称不能为空', trigger: 'blur' }],
  accountType: [{ required: true, message: '请选择账号类型', trigger: 'change' }],
  userFlag: [{ required: true, message: '请选择结算类型', trigger: 'change' }],
  paymentDay: [
    { required: true, validator: validateIs0, message: '账期天数不能为空', trigger: 'blur' }
  ],
  supLevel: [{ required: true, message: '请选择供应商等级', trigger: 'change' }],
  legalCardA: [{ required: true, message: '请上传法人身份证正面', trigger: 'change' }],
  legalCardB: [{ required: true, message: '请上传法人身份证反面', trigger: 'change' }],
  businessLicense: [
    {
      required: true,
      message: '请上传营业许可证三证合一',
      trigger: 'change'
    }
  ],
  contractStartDate: [{ required: true, message: '请选择供应商合同开始日期', trigger: 'change' }],
  contractEndDate: [{ required: true, message: '请选择供应商合同结束日期', trigger: 'change' }]
})
const onValidate = (name) => {
  formRef.value
    .validateField(name)
    .then(() => {
      console.log('验证通过')
    })
    .catch(() => {
      console.log('验证失败')
    })
}
const formRef = ref()
let form = ref(props.data)

const loading = ref(false)
const refuseLoading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const onSubmit = (type) => {
  const {
    legalCardA,
    legalCardB,
    legalCard,
    contractStartDate,
    contractEndDate,
    ...otherFormData
  } = form.value
  let arr = []
  if (legalCardA) arr.push(legalCardA)
  if (legalCardB) arr.push(legalCardB)
  const formData = {
    legalCard: arr.join(','),
    contractStartDate: outputDateAppendHSM(contractStartDate),
    contractEndDate: outputDateAppendHSM(contractStartDate),
    ...otherFormData
  }
  if (['add', 'edit'].includes(type)) {
    let func = addSupplier,
      msg = '新增成功'
    if (type === 'edit') {
      func = updateSupplier
      msg = '修改成功'
    }
    loading.value = true
    func(formData).then((response) => {
      loading.value = false
      if (response.resCode == '200') {
        close()
        ElMessage.success(msg)
        emit('onRefresh')
      }
    })
  } else if (['pass', 'dirPass'].includes(type)) {
    let func = auditPassSupplier
    if (type === 'dirPass') {
      func = directorAuditPass
    }
    loading.value = true
    func(formData).then((response) => {
      loading.value = false
      if (response.resCode === '200') {
        close()
        ElMessage.success('审核成功')
        emit('onRefresh')
      }
    })
  } else if (['refuse', 'dirRefuse'].includes(type)) {
    let func = auditRefuseSupplier
    if (type === 'dirRefuse') {
      func = directorAuditRefuse
    }
    refuseLoading.value = true
    ElMessageBox.prompt('', '审核驳回', {
      confirmButtonText: '提交',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入审核驳回理由',
      inputType: 'textarea'
    })
      .then(({ value }) => {
        func({
          supId: form.value.supId,
          operateRemark: value
        }).then((response) => {
          refuseLoading.value = false
          if (response.resCode === '200') {
            close()
            ElMessage.success('审核驳回成功')
            emit('onRefresh')
          }
        })
      })
      .catch((action) => {
        refuseLoading.value = false
      })
  }
}

const onSubmitWithValidate = (type) => {
  formRef.value.validate((valid) => {
    console.log(1111, valid, form.value)
    if (valid) {
      onSubmit(type)
    }
  })
}
</script>
<style lang="scss" scoped>
.flex-form-item {
  display: flex;
  align-items: center;
  > span {
    margin-right: 16px;
    margin-bottom: 16px;
  }
}
.dialog-footer {
  text-align: right;
}
</style>
