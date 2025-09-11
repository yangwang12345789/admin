<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">{{
          title ? title : type === 'create' ? '生成礼券' : '修改有效期'
        }}</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <template v-if="type == 'create'">
        <el-form-item label="礼券金额" prop="boxPrice">
          <Input
            v-model="form.boxPrice"
            @input="
              numberFn({
                data: form,
                name: `boxPrice`
              })
            "
            placeholder="请输入礼券金额"
          />
        </el-form-item>
        <el-form-item label="生成数量" prop="generateNum">
          <Input
            v-model="form.generateNum"
            @input="
              numberFn({
                data: form,
                name: `generateNum`,
                isInt: true
              })
            "
            placeholder="最多可生成3000个"
          />
        </el-form-item>
      </template>
      <el-form-item
        label="有效日期"
        prop="limitTime"
        :rules="
          type === 'create'
            ? [{ required: true, message: '有效日期不能为空', trigger: 'blur' }]
            : []
        "
      >
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :default-time="getDefaultTime()"
          placeholder="选择有效日期"
          class="width-all"
        />
      </el-form-item>
      <template v-if="!!hasRemark">
        <el-form-item label="备注" prop="operateRemark">
          <Input v-model="form.operateRemark" type="textarea" placeholder="请输入备注" />
        </el-form-item>
      </template>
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
import { editCardTempDate } from '@/apis/gift/giftCard'
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import { getDefaultTime } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'title', 'hasRemark', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({})
if (props.type === 'create') {
  rules.value.boxPrice = [{ required: true, message: '礼券金额不能为空', trigger: 'blur' }]
  rules.value.generateNum = [{ required: true, message: '生成数量不能为空', trigger: 'blur' }]
}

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
      let msg = props.type === 'create' ? '生成礼券成功' : `${props.title}成功`
      if (props.type !== 'create') {
        if (!form.value.limitTime && !form.value.operateRemark) {
          ElMessage.error('有效期和备注至少填一个有值才能提交')
          return
        }
      }
      const { cardType, boxShowName, ...formData } = form.value
      let func = props.submitApi ? props.submitApi : editCardTempDate
      loading.value = true
      func(formData).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success(msg)
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
