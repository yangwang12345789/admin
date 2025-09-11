<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加邮件模版' : '修改邮件模版'"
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
      <el-form-item label="模版名称" prop="emailTempName">
        <Input v-model="form.emailTempName" placeholder="请输入模版名称" />
      </el-form-item>

      <el-form-item label="邮件内容" prop="emailTempContent">
        <HighEdior v-model="form.emailTempContent" ref="editorRef" />
      </el-form-item>

      <el-form-item
        label="是否需要参数"
        prop="isHaveParam"
        :rules="[
          {
            validator: validateIsEmpty,
            message: '请选择',
            trigger: 'change'
          }
        ]"
      >
        <el-switch v-model="form.isHaveParam" :active-value="1" :inactive-value="0" />
        <span>{{ form.isHaveParam === 0 ? '否' : '是' }}</span>
        <div class="red">
          若发送邮件模板需要动态参数，动态参数用占位字符串，{}为文本内容替换占位符，[]为礼券二维码展示专用占位符，例如，姓名用{name}，礼券二维码[boxUrl]。
        </div>
      </el-form-item>

      <el-form-item label="模版备注" prop="emailTempRemark">
        <Input
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 4 }"
          v-model="form.emailTempRemark"
          placeholder="请输入模版备注"
        />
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
import { onMounted, ref } from 'vue'
import { updateEmailTemp, saveEmailTemp } from '@/apis/email/template'
import { ElMessage } from 'element-plus'
import HighEdior from '@components/HighEdior/index.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validateIsEmpty } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  emailTempName: [{ required: true, message: '模版名称不能为空', trigger: 'blur' }],
  emailTempContent: [{ required: true, message: '邮件内容不能为空', trigger: 'blur' }],
  emailTempRemark: [{ required: true, message: '邮件备注不能为空', trigger: 'blur' }]
})
const editorRef = ref()
const formRef = ref()

let form = ref(
  Object.assign(
    {
      isHaveParam: 0
    },
    props.data
  )
)

const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = saveEmailTemp
      if (props.type === 'edit') {
        func = updateEmailTemp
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

onMounted(() => {
  if (props.type === 'view') {
    setTimeout(() => {
      editorRef.value?.setReadOnly(true)
    })
  }
})
</script>

<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.red {
  color: red;
  line-height: 20px !important;
}
</style>
