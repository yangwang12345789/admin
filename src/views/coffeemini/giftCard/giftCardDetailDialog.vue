<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '新增线下礼物卡' : type === 'edit' ? '修改线下礼物卡' : '查看'"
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
      :scroll-to-error="true"
    >
      <el-form-item label="礼物卡名称" prop="cardTempName">
        <Input v-model="form.cardTempName" placeholder="请输入礼物卡名称" />
      </el-form-item>

      <el-form-item label="礼物卡类型" prop="cardType">
        <el-select v-model="form.cardType" placeholder="请选择" :disabled="type === 'edit'">
          <el-option
            v-for="item in cardTypeOptions.filter((item) => item.value !== '')"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="客户名称" prop="channelName">
        <AutoComplete
          v-model="form.channelName"
          placeholder="请输入客户名称"
          @select="onSelectChannelName"
          :suggestionsApi="queryChannelByName"
          valueKey="channelId"
          nameKey="channelName"
          searchKey="channelName"
          :searchData="{
            distributorId: form.distributorId
          }"
          :disabled="['view'].includes(type)"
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

      <el-form-item label="录音背景图" prop="tplImg">
        <UploadPreviewButton
          tips="建议尺寸750*850"
          v-model="form.tplImg"
          :limit="1"
          @onSuccess="onValidate('tplImg')"
        />
      </el-form-item>

      <el-form-item label="领取礼物背景图" prop="giftBackImg">
        <UploadPreviewButton
          tips="建议尺寸750*850"
          v-model="form.giftBackImg"
          :limit="1"
          @onSuccess="onValidate('giftBackImg')"
        />
      </el-form-item>

      <el-form-item label="首页背景图" prop="homeBackImg">
        <UploadPreviewButton
          v-model="form.homeBackImg"
          :limit="1"
          @onSuccess="onValidate('homeBackImg')"
        />
      </el-form-item>

      <el-form-item label="商品banner图" prop="goodsBannerImg">
        <UploadPreviewButton
          v-model="form.goodsBannerImg"
          :limit="1"
          @onSuccess="onValidate('goodsBannerImg')"
        />
      </el-form-item>

      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" placeholder="请输入备注" />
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
import { cloneDeep } from 'lodash'
import { cardTypeOptions } from '@/apis/coffeemini/giftCard'
import { queryChannelByName } from '@/apis/distributor/postCard'
import { querySalesManByName } from '@/apis/project/customer'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const onSelectChannelName = (val) => {
  form.value.channelId = val.channelId
  form.value.channelName = val.channelName
}

const onSelectSales = (val) => {
  form.value.salesId = val.userId
  form.value.salesName = val.showname
}
const rules = ref({
  cardTempName: [{ required: true, message: '礼物卡名称不能为空', trigger: 'blur' }],
  tplImg: [{ required: true, message: '请选择图片', trigger: 'change' }],
  cardType: [{ required: true, message: '请选择', trigger: 'change' }],
  homeBackImg: [{ required: true, message: '请选择', trigger: 'change' }],
  giftBackImg: [{ required: true, message: '请选择', trigger: 'change' }],
  goodsBannerImg: [{ required: true, message: '请选择', trigger: 'change' }],
  salesName: [
    {
      required: true,
      message: '请选择业务员',
      trigger: 'blur'
    }
  ]
})
const formRef = ref()
let form = ref(
  Object.assign(
    {},
    {
      homeBackImg:
        'https://image.liwuhez.com/gift/20250701/cba54755ab1f0f7ebcdc89ef8b3734a1751367446428.png',
      goodsBannerImg:
        'https://image.liwuhez.com/gift/20250701/3cf086fda9e4488f2e9e14aa00150141751367451806.png',
      giftBackImg: 'https://image.liwuhez.com/gift/20250702/领取背景图1751438556719.png',
      tplImg:
        'https://image.liwuhez.com/gift/20250702/adc7fd695d1ac0a28279a93bf970d421751422390366.png',
      leftButColor: '#B11B2F',
      rightButColor: '#B11B2F',
      tplColor: '#FFF9F1'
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
      loading.value = true

      emit('onSubmit', form.value)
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
