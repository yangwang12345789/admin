<template>
  <el-dialog
    :align-center="true"
    title="变更模版"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="150px">
      <el-form-item label="礼券名称" prop="boxShowName">
        <AutoComplete
          v-model="form.boxShowName"
          placeholder="请输入关联礼券名称"
          :suggestionsApi="unRelevanceByName"
          valueKey="boxTempId"
          nameKey="boxShowName"
          @select="onSelect"
          arrayKey="boxTempList"
        />
      </el-form-item>
      <el-form-item label="初始金额" prop="boxInitPrice">
        <Input v-model="form.boxInitPrice" placeholder="请输入初始金额" />
      </el-form-item>
      <el-form-item label="礼券面值" prop="boxPrice">
        <Input v-model="form.boxPrice" placeholder="请输入礼券面值" />
      </el-form-item>
      <el-form-item label="当前金额" prop="boxUsablePrice">
        <Input v-model="form.boxUsablePrice" placeholder="请输入礼券金额" />
      </el-form-item>

      <el-form-item label="有效日期" prop="limitTime">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :default-time="getDefaultTime()"
          style="width: 100%"
          placeholder="选择有效日期"
        />
      </el-form-item>
      <el-form-item label="礼券备注" prop="boxRemark">
        <Input v-model="form.boxRemark" type="textarea" placeholder="请输入备注" />
      </el-form-item>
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
import { ElMessage } from 'element-plus'
import { unRelevanceByName } from '@/apis/gift/unRelevance'
import { batchUpdateBoxTemp } from '@/apis/gift/giftCard'
import { getDefaultTime } from '@/utils'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onSelect = (val) => {
  form.value.boxTempId = val.boxTempId
  form.value.boxShowName = val.boxShowName
}
const rules = ref({
  boxInitPrice: [{ required: true, message: '初始金额不能为空', trigger: 'blur' }],
  boxPrice: [{ required: true, message: '礼券面值不能为空', trigger: 'blur' }],
  boxUsablePrice: [{ required: true, message: '当前金额不能为空', trigger: 'blur' }],
  limitTime: [{ required: true, message: '有效日期不能为空', trigger: 'blur' }],
  boxShowName: [
    {
      required: true,
      message: '请选择有效的关联礼券名称',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
let form = ref(Object.assign({}, props.data))
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      batchUpdateBoxTemp(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('变更成功')
          emit('onRefresh')
        }
      })
    }
  })
}

defineExpose({
  close,
  setLoading: (v) => {
    loading.value = v
  }
})
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.link {
  margin-left: 16px;
}
.active {
  margin-left: 6px;
}
</style>
