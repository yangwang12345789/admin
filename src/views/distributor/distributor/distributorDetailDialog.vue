<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '新增' : type === 'view' ? '查看' : '编辑'"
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
      <el-form-item label="分销商名称" prop="distributorName">
        <Input v-model="form.distributorName" placeholder="请输入分销商名称" />
      </el-form-item>
      <el-form-item label="分销商标签" prop="distributorLabel">
        <AutoComplete
          v-model="form.distributorLabel"
          placeholder="请输入分销商标签"
          @select="onSelectLabel"
          :suggestionsApi="queryDistributorLabelList"
          valueKey="itemId"
          nameKey="itemValue"
          searchKey="itemValue"
          :disabled="['view'].includes(type)"
        />
      </el-form-item>
      <el-form-item label="分销商性质" prop="distributorNature">
        <el-radio-group v-model="form.distributorNature">
          <el-radio :value="0">企业</el-radio>
          <el-radio :value="1">个人</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item
        :label="form.distributorNature === 1 ? '身份证' : '营业执照'"
        prop="businessLicenseOrIdCard"
        class="input-required"
      >
        <UploadList
          type="picture-card"
          accept=".jpg,.jpeg,.png"
          :limit="5"
          v-model="form.businessLicenseOrIdCard"
          @onSuccess="onValidate('businessLicenseOrIdCard')"
          ref="businessLicenseOrIdCardRef"
        />
      </el-form-item>

      <el-form-item label="联系人" prop="contact">
        <Input v-model="form.contact" placeholder="请输入联系人" />
      </el-form-item>
      <el-form-item label="手机号" prop="mobile">
        <Input v-model="form.mobile" maxlength="11" placeholder="请输入供应商手机号" />
      </el-form-item>
      <el-form-item label="银行账户类别" prop="bankAccountType">
        <el-radio-group v-model="form.bankAccountType">
          <el-radio :value="0">企业</el-radio>
          <el-radio :value="1">个人</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item
        prop="bankPayeeName"
        :rules="[
          {
            required: true,
            message: `请输入${form.bankAccountType === 1 ? ' 收款人姓名' : '公司名称'}`,
            trigger: 'blur'
          }
        ]"
        :label="form.bankAccountType === 1 ? ' 收款人姓名' : '公司名称'"
      >
        <Input
          v-model="form.bankPayeeName"
          :placeholder="`请输入${form.bankAccountType === 1 ? ' 收款人姓名' : '公司名称'}`"
        />
      </el-form-item>

      <el-form-item
        prop="bankNo"
        :rules="[
          {
            required: true,
            message: `请输入${form.bankAccountType === 1 ? ' 银行卡号' : '公司银行账号'}`,
            trigger: 'blur'
          }
        ]"
        :label="form.bankAccountType === 1 ? ' 银行卡号' : '公司银行账号'"
      >
        <Input
          v-model="form.bankNo"
          :placeholder="`请输入${form.bankAccountType === 1 ? ' 银行卡号' : '公司银行账号'}`"
        />
      </el-form-item>

      <el-form-item
        prop="bankName"
        :rules="[
          {
            required: true,
            message: `请输入开户银行`,
            trigger: 'blur'
          }
        ]"
        label="开户银行"
      >
        <Input v-model="form.bankName" placeholder="请输入开户银行" />
      </el-form-item>

      <el-form-item
        prop="bankBranchName"
        :rules="[
          {
            required: true,
            message: `请输入开户支行`,
            trigger: 'blur'
          }
        ]"
        label="开户支行"
      >
        <Input v-model="form.bankBranchName" placeholder="请输入开户支行" />
      </el-form-item>

      <el-form-item label="分销商合同">
        <UploadList
          type="picture-card"
          accept=".jpg,.jpeg,.png"
          :limit="5"
          v-model="form.distributorContract"
          @onSuccess="onValidate('distributorContract')"
          ref="distributorContractRef"
        />
      </el-form-item>
      <el-form-item label="业务员" prop="salesName">
        <AutoComplete
          v-model="form.salesName"
          placeholder="请输入业务员"
          @select="onSelectSales"
          :suggestionsApi="querySalesManByName"
          valueKey="userId"
          nameKey="showname"
          searchKey="name"
          :disabled="['view'].includes(type)"
        />
      </el-form-item>

      <el-form-item label="分销商账号">
        <AutoComplete
          v-model="form.distAccountName"
          placeholder="请输入分销商账号"
          @select="onSelectDistAccountName"
          :suggestionsApi="queryUserListByName"
          valueKey="distAccountId"
          nameKey="showname"
          searchKey="showname"
          :disabled="['view'].includes(type)"
        />
      </el-form-item>

      <el-form-item label="备注">
        <Input v-model="form.distributorRemark" type="textarea" placeholder="请输入备注" />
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
import { ref, watchEffect } from 'vue'
import {
  saveDistributor,
  updateDistributor,
  queryUserListByName
} from '@/apis/distributor/distributor'
import { queryDistributorLabelList } from '@/apis/system/tag'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
import { querySalesManByName } from '@/apis/project/customer'
import { cloneDeep } from 'lodash'

const { validatorPhone } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])

const onValidate = (name) => {
  formRef.value.validateField(name)
}

const onSelectSales = (val) => {
  form.value.salesId = val.userId
  form.value.salesName = val.showname
}
const onSelectDistAccountName = (val) => {
  form.value.distAccountId = val.userId
  form.value.distAccountName = val.showname
}

const onSelectLabel = (val) => {
  form.value.distributorLabel = val.itemValue
}
const rules = ref({
  distributorName: [{ required: true, message: '分销商名称不能为空', trigger: 'blur' }],
  contact: [{ required: true, message: '联系人不能为空', trigger: 'blur' }],
  salesName: [
    {
      required: true,
      message: '请选择业务员',
      trigger: 'blur'
    }
  ],
  distributorNature: [{ required: true, message: '分销商性质不能为空', trigger: 'change' }],
  businessLicenseOrIdCard: [{ required: true, message: '不能为空', trigger: 'change' }],
  bankAccountType: [{ required: true, message: '银行账户类别不能为空', trigger: 'change' }],
  mobile: [
    { required: true, message: '手机号不能为空', trigger: 'blur' },
    {
      validator: validatorPhone,
      message: '请输入有效的手机号',
      trigger: 'blur'
    }
  ],
  status: [{ required: true, message: '不能为空', trigger: 'change' }],
  distributorLabel: [
    {
      required: true,
      message: '请选择分销商标签',
      trigger: 'blur'
    }
  ]
})
const formRef = ref()
let form = ref(Object.assign({ distributorNature: 0, bankAccountType: 0 }, props.data))
const loading = ref(false)
const distributorContractRef = ref()
const businessLicenseOrIdCardRef = ref()

watchEffect(() => {
  if (props.data.distributorContract) {
    distributorContractRef.value?.setFileList(
      props.data.distributorContract.split(',').map((item) => ({ fileUrl: item }))
    )
  }
  if (props.data.businessLicenseOrIdCard) {
    businessLicenseOrIdCardRef.value?.setFileList(
      props.data.businessLicenseOrIdCard.split(',').map((item) => ({ fileUrl: item }))
    )
  }
})

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = saveDistributor
      if (props.type === 'edit') {
        func = updateDistributor
      }
      let formData = cloneDeep(form.value)

      if (
        Array.isArray(form.value.businessLicenseOrIdCard) &&
        form.value.businessLicenseOrIdCard?.length > 0
      ) {
        formData.businessLicenseOrIdCard = form.value.businessLicenseOrIdCard
          .map((item) => item?.fileUrl)
          .join(',')
      }
      if (
        Array.isArray(form.value.distributorContract) &&
        form.value.distributorContract?.length > 0
      ) {
        formData.distributorContract = form.value.distributorContract
          .map((item) => item?.fileUrl)
          .join(',')
      }

      func(formData).then((response) => {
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
