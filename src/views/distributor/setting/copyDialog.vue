<template>
  <el-dialog
    :align-center="true"
    title="复制商城"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <div class="transfer-container">
        <!-- 左侧源客户 -->
        <el-form-item class="form-item" label="源客户" prop="channelName">
          <el-autocomplete
            v-model="form.channelName"
            :fetch-suggestions="querySearch"
            value-key="channelName"
            placeholder="请输入客户名称"
            @select="onSelectChannelName"
          />
          <div class="info">以该客户的商城数据为准</div>
        </el-form-item>

        <!-- 中间箭头 -->
        <div class="arrow-container">
          <div class="arrow-icon">→</div>
        </div>

        <!-- 右侧目标客户 -->
        <el-form-item class="form-item" label="目标客户" prop="targetCustomer">
          <el-autocomplete
            value-key="channelName"
            v-model="form.targetCustomer"
            :fetch-suggestions="querySearch"
            placeholder="请输入客户名称"
            @select="onSelectTargetCustomer"
          />
          <div class="info">将次客户的商城进行全部覆盖</div>
        </el-form-item>
      </div>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button type="primary" :loading="loading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { mallCopy } from '@/apis/distributor/setting'
import { ElMessage } from 'element-plus'
import { queryAllChannelList } from '@/apis/distributor/setting'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const onSelectChannelName = (val) => {
  form.value.sourceMallId = val.mallId
  form.value.channelName = val.channelName
}

const onSelectTargetCustomer = (val) => {
  form.value.targetMallId = val.mallId
  form.value.targetCustomerName = val.channelName
}

const rules = ref({
  channelName: [
    {
      required: true,
      message: '请选择源客户',
      trigger: 'blur'
    }
  ],
  targetCustomer: {
    required: true,
    message: '请选择目标客户',
    trigger: 'blur'
  }
})
const formRef = ref()
// 表单数据
const form = ref({})

const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const querySearch = async (queryString, cb) => {
  const results = await queryAllChannelList()
  cb(results.data)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      console.log('>>> submit', form.value)

      loading.value = true
      const { sourceMallId, targetMallId } = form.value
      mallCopy({ sourceMallId, targetMallId }).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('复制成功')
        }
      })
    }
  })
}
</script>
<style scoped>
.transfer-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 20px;
}

.form-item {
  flex: 1;
  margin: 0 10px;
}

.form-item:first-child {
  margin-left: 0;
}

.form-item:last-child {
  margin-right: 0;
}

.arrow-container {
  display: flex;
  align-items: center;
  flex-direction: column;
  justify-content: center;
}

.arrow-line {
  width: 2px;
  height: 30px;
  background-color: #909399;
  margin-bottom: 4px;
}

.arrow-icon {
  font-size: 20px;
  color: #909399;
}
</style>
