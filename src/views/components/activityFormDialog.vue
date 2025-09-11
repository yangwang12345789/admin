<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '配置活动' : '修改活动'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="活动名称" prop="activeName">
        <Input v-model="form.activeName" placeholder="请输入活动名称" />
      </el-form-item>

      <el-form-item label="活动标题" prop="activeTitle">
        <Input v-model="form.activeTitle" placeholder="请输入活动标题" />
      </el-form-item>
      <el-form-item label="活动副标题" prop="activeSubtitle">
        <Input v-model="form.activeSubtitle" placeholder="请输入活动副标题" />
      </el-form-item>
      <el-form-item label="活动位置" prop="activeFloor">
        <el-select v-model="form.activeFloor" placeholder="请选择活动位置" style="width: 100%">
          <el-option
            v-for="dict in activeFloorOptions"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="活动链接" prop="activeJump">
        <el-radio-group v-model="form.activeJump">
          <el-radio :value="item.value" :key="item.value" v-for="item in activeJumpOptions">{{
            item.label
          }}</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="活动状态" prop="activeStatus">
        <el-radio-group v-model="form.activeStatus">
          <el-radio :value="item.value" :key="item.value" v-for="item in activeStatusOptions">{{
            item.label
          }}</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="排序" prop="sort" class="input-required">
        <Input
          @input="
            numberFn({
              data: form,
              name: `sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          v-model="form.sort"
        />
      </el-form-item>
      <el-form-item label="活动图片" prop="activeImg">
        <UploadPreviewButton v-model="form.activeImg" @onSuccess="onValidate('activeImg')" />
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
import { activeFloorOptions, activeJumpOptions, activeStatusOptions } from '@/apis/gift/coupon'
import useCommonMixins from '@/hooks/useCommonMixins'
import { useRoute } from 'vue-router'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'apis'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  activeName: [{ required: true, message: '活动名称不能为空', trigger: 'change' }],
  activeTitle: [{ required: true, message: '活动标题不能为空', trigger: 'change' }],
  activeSubtitle: [{ required: true, message: '活动副标题不能为空', trigger: 'change' }],
  activeFloor: [{ required: true, message: '请选择活动位置', trigger: 'change' }],
  activeJump: [{ required: true, message: '请选择活动链接', trigger: 'change' }],
  activeStatus: [{ required: true, message: '请选择活动状态', trigger: 'change' }]
})
const formRef = ref()
let form = ref(props.data)
const loading = ref(false)
const route = useRoute()

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      props.apis[props.type](form.value).then((response) => {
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
