<template>
  <el-dialog
    :align-center="true"
    title="填写弹窗内容"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form :rules="rules" ref="formRef" :model="form" label-width="100px">
      <el-form-item
        label="弹窗内容"
        prop="homeScreenContent"
        :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
      >
        <HighEdior v-model="form.homeScreenContent" :disabled="disabled" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer" v-if="!disabled">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import HighEdior from '@components/HighEdior/index.vue'
import cloneDeep from 'lodash/cloneDeep'

const props = defineProps(['modelValue', 'data', 'disabled'])
const emit = defineEmits(['update:modelValue', 'submit'])
const rules = ref({})
const formRef = ref()

let form = ref(cloneDeep(props.data))

const close = () => {
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((isValid) => {
    if (isValid) {
      console.log('submit', form.value)
      emit('submit', form.value)
      close()
    }
  })
}
</script>

<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}

.input-new-tag {
  width: 90px;
  margin-right: 10px;
  vertical-align: bottom;
}
.active {
  margin-left: 6px;
}
</style>
<style lang="scss">
.name .el-tag {
  margin-right: 16px;
}
</style>
