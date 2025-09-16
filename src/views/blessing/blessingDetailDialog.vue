<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加祝福码模板' : '修改祝福码模板'"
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
      <el-form-item label="模板名称" prop="tplName">
        <Input v-model="form.tplName" placeholder="请输入模板名称" />
      </el-form-item>

      <el-form-item label="模板类型" prop="tplType" class="input-required">
        <el-radio-group v-model="form.tplType" @change="resetFile">
          <el-radio
            v-for="item in tplTypeOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :value="item.value"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.tplType === 1">
        <el-form-item label="背景颜色" prop="tplColor">
          <Input v-model="form.tplColor" placeholder="请输入背景颜色" />
        </el-form-item>

        <el-form-item
          label="播放图标"
          prop="tplButImg"
          class="input-required"
          :rules="[{ required: true, message: '请上传播放图标', trigger: 'change' }]"
        >
          <UploadList
            type="picture-card"
            accept=".jpg,.jpeg,.png"
            :limit="3"
            v-model="form.tplButImg"
            ref="tplButImgRef"
            @onSuccess="onValidate('tplButImg')"
          />
        </el-form-item>
        <el-form-item
          label="重录按钮背景色"
          prop="leftButColor"
          class="input-required"
          :rules="[{ required: true, message: '请输入重录按钮背景色', trigger: 'blur' }]"
        >
          <Input v-model="form.leftButColor" placeholder="请输入重录按钮背景色" />
        </el-form-item>
        <el-form-item
          label="试听按钮背景色"
          prop="rightButColor"
          class="input-required"
          :rules="[{ required: true, message: '请输入试听按钮背景色', trigger: 'blur' }]"
        >
          <Input v-model="form.rightButColor" placeholder="请输入试听按钮背景色" />
        </el-form-item>
      </template>
      <template v-if="form.tplType === 2">
        <el-form-item
          label="背景音乐"
          prop="tplMusic"
          :rules="[{ required: true, message: '请上传背景音乐', trigger: 'change' }]"
        >
          <UploadList
            accept=".mp3"
            :limit="1"
            v-model="form.tplMusic"
            ref="tplMusicRef"
            @onSuccess="onValidate('tplMusic')"
          />
        </el-form-item>
      </template>

      <el-form-item label="图片" prop="tplImg">
        <UploadPreviewButton
          :tips="form.tplType === 1 ? '建议尺寸750*850' : '建议尺寸750*1334'"
          v-model="form.tplImg"
          :limit="1"
          @onSuccess="onValidate('tplImg')"
        />
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" placeholder="请输入备注" />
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
import { ref, watchEffect } from 'vue'
import { tplTypeOptions, updateBlessingTemp, addBlessingTemp } from '@/apis/blessing/blessing'
import { ElMessage } from 'element-plus'
import { cloneDeep } from 'lodash'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  tplName: [{ required: true, message: '模板名称不能为空', trigger: 'blur' }],
  tplImg: [{ required: true, message: '请选择图片', trigger: 'change' }]
})
const formRef = ref()
let form = ref(
  Object.assign(
    {},
    {
      tplType: 1,
      leftButColor: '#ed585f',
      rightButColor: '#f62ca0'
    },
    cloneDeep(props.data)
  )
)

const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  resetFile()
  emit('update:modelValue', false)
}
const tplMusicRef = ref()
const tplButImgRef = ref()
const resetFile = () => {
  form.tplButImg = tplButImgRef.value?.setFileList(props.data.tplButImg)
  tplMusicRef.value?.setFileList([])
}

watchEffect(() => {
  if (props.data.tplButImg) {
    tplButImgRef.value?.setFileList(props.data.tplButImg)
  }
  if (props.data.tplMusic) {
    tplMusicRef.value?.setFileList(props.data.tplMusic)
  }
})

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      const { tplMusic, tplButImg, ...formData } = form.value
      if (form.value.tplType === 2) {
        formData.tplMusic = tplMusic?.[0].fileUrl
      }
      if (form.value.tplType === 1) {
        formData.tplButImg = tplButImg.map((item) => item?.fileUrl).join(',')
      }
      let func = addBlessingTemp

      loading.value = true
      if (props.type === 'edit') {
        func = updateBlessingTemp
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
