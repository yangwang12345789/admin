<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '新增' : '编辑'"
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
      <el-form-item label="渠道客户名称" prop="channelName"
        ><Input v-model="form.channelName" placeholder="请输入渠道客户名称"
      /></el-form-item>

      <el-form-item label="客户标签" prop="channelLabel">
        <AutoComplete
          v-model="form.channelLabel"
          placeholder="请输入客户标签"
          @select="onSelectLabel"
          :suggestionsApi="queryChannelLabelList"
          valueKey="itemId"
          nameKey="itemValue"
          searchKey="itemValue"
          :disabled="['view'].includes(type)"
        />
      </el-form-item>

      <el-form-item label="分销商名称" prop="distributorName">
        <AutoComplete
          v-model="form.distributorName"
          placeholder="请输入分销商名称"
          @select="onSelectSales"
          :suggestionsApi="queryDistributorListByName"
          valueKey="distributorId"
          nameKey="distributorName"
          searchKey="name"
          :disabled="['view'].includes(type)"
        />
      </el-form-item>
      <el-form-item label="状态" prop="channelStatus">
        <el-switch v-model="form.channelStatus" :active-value="0" :inactive-value="1" />
        <span class="active">{{ form.channelStatus === 0 ? '开启' : '关闭' }}</span>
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
import { saveDistributor, updateDistributor } from '@/apis/distributor/client'
import { ElMessage } from 'element-plus'
import { queryDistributorListByName } from '@/apis/distributor/distributor'
import { queryChannelLabelList } from '@/apis/system/tag'

const onSelectSales = (val) => {
  form.value.distributorId = val.distributorId
  form.value.distributorName = val.distributorName
}
const onSelectLabel = (val) => {
  form.value.channelLabel = val.itemValue
}
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const rules = ref({
  channelName: [{ required: true, message: '渠道客户名称不能为空', trigger: 'blur' }],
  distributorName: [
    {
      required: true,
      message: '请选择分销商',
      trigger: 'blur'
    }
  ],
  channelStatus: [{ required: true, message: '不能为空', trigger: 'change' }],
  channelLabel: [
    {
      required: true,
      message: '请选择分销商标签',
      trigger: 'blur'
    }
  ]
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
      let func = saveDistributor
      if (props.type === 'edit') {
        func = updateDistributor
      }
      func(form.value).then((response) => {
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
