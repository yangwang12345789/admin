<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加短信模板' : '修改短信模板'"
    :model-value="modelValue"
    :width="type === 'view' ? '500px' : '1100px'"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="template_wrap"
  >
    <el-form
      ref="formRef"
      v-if="type !== 'view'"
      :model="form"
      :rules="rules"
      label-width="120px"
      style="width: 70%; float: left"
    >
      <el-form-item label="短信名称" prop="tempName">
        <Input v-model="form.tempName" placeholder="请输入短信名称，不超过30字" maxlength="30" />
      </el-form-item>

      <el-form-item label="短信类型" prop="tempType">
        <el-radio-group v-model="form.tempType">
          <el-radio
            v-for="item in tempTypeOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :value="item.value"
          >
            {{ item.label }}
          </el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.tempType == 1">
        <el-form-item label="模板内容" prop="smsFileDTOList">
          <UploadList
            ref="smsFileDTOListRef"
            accept=".jpg,.jpeg,.png,.mp3,.mp4"
            v-model="form.smsFileDTOList"
            tips="图片支持gif、jpg、png格式，音频支持mp3格式，视频支持mp4格式，只支持上传一个视频文件"
          />
        </el-form-item>

        <el-form-item
          label="签名名称"
          prop="signId"
          :rules="[{ required: true, message: '请输入短信签名', trigger: 'blur' }]"
        >
          <AutoComplete
            v-model="form.signName"
            placeholder="请输入短信签名"
            :suggestionsApi="getAllSign"
            valueKey="signId"
            nameKey="signName"
            @select="onSelectSign"
            arrayKey="resultList"
          />
        </el-form-item>
      </template>
      <template v-else>
        <el-form-item label="短信内容" prop="smsContent">
          <Input v-model="form.smsContent" type="textarea" :rows="3" placeholder="请输入短信内容" />
        </el-form-item>
      </template>
      <el-form-item label="是否是参数模板" prop="hasVars">
        <el-radio-group v-model="form.hasVars">
          <el-radio :value="0">否</el-radio>
          <el-radio :value="1">是</el-radio>
        </el-radio-group>
        <div class="red width-all">模板参数只能设置在第一个文本帧，占位符以“{1}”开始递增</div>
      </el-form-item>

      <el-form-item label="模板备注" prop="tempRemark">
        <Input v-model="form.tempRemark" type="textarea" :rows="3" placeholder="请输入模板备注" />
      </el-form-item>

      <template v-if="form.tempType == 1">
        <el-form-item label="申请说明" prop="applyRemark">
          <Input
            v-model="form.applyRemark"
            type="textarea"
            :rows="3"
            placeholder="请输入模板备注"
          />
        </el-form-item>
      </template>
    </el-form>
    <div :class="type === 'view' ? 'template-view-wrap' : 'emulator-frame-wrap'">
      <div class="emulator-frame">
        <div class="emulator-speaker"></div>
        <div class="emulator-screen">
          <div class="emulator-bubble ac-bubble">
            <h3>{{ form.tempName }}</h3>
            <p style="white-space: pre-wrap" v-if="form.tempType == 0">{{ form.smsContent }}</p>
            <div v-if="form.tempType == 1">
              <div v-for="(item, index) in form.smsFileDTOList" :key="index">
                <p style="white-space: pre-wrap" v-if="item.fileType == 'txt'">
                  {{ item.content }}
                </p>
                <img v-if="item.fileType == 'image'" :src="item.fileUrl" />
                <audio
                  v-if="item.fileType == 'audio'"
                  :src="item.fileUrl"
                  controls="controls"
                ></audio>
                <video
                  v-if="item.fileType == 'video'"
                  :src="item.fileUrl"
                  controls="controls"
                ></video>
              </div>
            </div>
          </div>
        </div>
        <div class="emulator-button"></div>
      </div>
      <div class="m5">
        <p class="c-gray">
          <i class="el-icon-warning-outline" />此功能仅作为内容预览，具体情况以实际发送为准
        </p>
      </div>
    </div>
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
import { ref } from 'vue'
import { tempTypeOptions } from '@/apis/sms/company'
import { addTemp, updateTemp } from '@/apis/sms/template'
import { getAllSign } from '@/apis/sms/sign'
import { ElMessage } from 'element-plus'

const onSelectSign = (val) => {
  form.value.signId = val.signId
  form.value.signName = val.signName
}

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = ref({
  tempName: [{ required: true, message: '短信名称不能为空', trigger: 'blur' }],
  tempType: [{ required: true, message: '请选择短信类型', trigger: 'change' }]
})

const formRef = ref()
let form = ref(
  Object.assign(
    {
      tempType: 0,
      smsFileDTOList: [],
      hasVars: 0
    },
    props.data
  )
)

const smsFileDTOListRef = ref()
watchEffect(() => {
  if (props.data.smsFileDTOList) {
    smsFileDTOListRef.value?.setFileList(props.data.smsFileDTOList)
  }
})

const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = addTemp
      if (props.type === 'edit') {
        func = updateTemp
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

<style lang="scss" scoped>
.template_wrap {
  .template_size {
    position: absolute;
    bottom: 0;
    right: 0;
    background: #eee;
    line-height: 20px;
    padding: 1px 8px;
    color: #aaa;
    font-size: 12px;
    span {
      color: #ab2918;
    }
  }
  .emulator-frame-wrap {
    width: 30%;
    float: right;
    padding: 0 0 0 10px;
  }
  .template-view-wrap {
    width: 80%;
    margin: 0 auto;
  }
  .emulator-frame {
    background: #fbfbfb;
  }
  .emulator-frame,
  .emulator-speaker,
  .emulator-screen,
  .emulator-button {
    border: 1px solid #ddd;
    border-radius: 10px;
  }
  .emulator-speaker {
    height: 5px;
    width: 40px;
    margin: 25px auto;
  }
  .emulator-screen {
    background: #fbfbfb;
    border-radius: 3px;
    margin: 0 5px;
    min-height: 400px;
  }
  .emulator-bubble {
    background: #e6e7ec;
    border-radius: 10px;
    margin: 20px;
    padding: 10px;
    position: relative;
    color: #666;
    min-height: 40px;
    word-wrap: break-word;
    &::after {
      content: '';
      position: absolute;
      bottom: 5px;
      left: -10px;
      border-bottom: 15px solid #e6e7ec;
      border-left: 15px solid transparent;
    }
    h3 {
      margin-bottom: 5px;
    }
    p {
      line-height: 18px;
    }
    img,
    audio,
    video {
      width: 100%;
      margin-bottom: 5px;
    }
  }
  .emulator-button {
    border-radius: 100%;
    width: 30px;
    height: 30px;
    margin: 10px auto;
  }
}
</style>
