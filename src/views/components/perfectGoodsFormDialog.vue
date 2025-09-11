<template>
  <el-dialog
    :align-center="true"
    title="完善商品信息"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="商品简介" prop="goodsIntro">
        <Input
          v-model="form.goodsIntro"
          type="textarea"
          :rows="4"
          placeholder="简述产品或者品牌的亮点，激发消费者购买欲，必须是80字以内，勿超！"
        />
      </el-form-item>
      <el-form-item label="商品主图" prop="goodsUrl">
        <UploadPreviewButton
          v-model="form.goodsUrl"
          ref="goodsUrlRef"
          tips="商品主图背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中"
          @onSuccess="onValidate('goodsUrl')"
          :isNeedWhite="true"
        />
      </el-form-item>
      <el-form-item label="商品轮播图" prop="goodsRollUrl">
        <image-drag
          :limit="5"
          :tips="bannerTips"
          v-model="form.goodsRollUrl"
          ref="goodsRollUrlRef"
          @onSuccess="onValidate('goodsRollUrl')"
        />
      </el-form-item>

      <el-form-item label="商品详情图" prop="goodsDetailUrl">
        <image-drag
          :limit="30"
          :tips="detailTips"
          v-model="form.goodsDetailUrl"
          ref="goodsDetailUrlRef"
          @onSuccess="onValidate('goodsDetailUrl')"
        />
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
import { reactive, ref, nextTick, onBeforeMount } from 'vue'
import { searchCountryByName2 } from '@/apis/applets/country'
import { getGoods } from '@/apis/goods/goods'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
import { pick } from 'lodash'
const bannerTips =
  '商品展示图片，首张展示图片背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中，大小不超过2M'
const detailTips =
  '商品详情图片，图片尺寸为宽720*高不限(像素)，建议单张大小不超过2M，数量不超过30张，图片中必须包含商品名称、商品型号、商品配置/参数/明细等具体信息，食品和洗护用品要添加保质期，详情页中不得含有广告限制词，不符要求的商品审核一律不予通过'

const { validateImage } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'hasCountry', 'submitApi'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])

const onValidate = (name) => {
  formRef.value
    .validateField(name)
    .then(() => {
      console.log('验证通过')
    })
    .catch(() => {
      console.log('验证失败')
    })
}
const onSelectBrandCountry = (val) => {
  form.value.brandCountryId = val.countryId
  form.value.brandCountryZhName = val.zhCountryName
}
const rules = reactive({
  goodsIntro: [{ required: true, message: '请填写商品简介', trigger: 'blur' }],
  goodsUrl: [
    { required: true, validator: validateImage, message: '请上传商品主图', trigger: 'change' }
  ],
  goodsRollUrl: [
    { required: true, validator: validateImage, message: '请上传商品轮播图', trigger: 'change' }
  ],
  goodsDetailUrl: [
    { required: true, validator: validateImage, message: '请上传商品详情图', trigger: 'change' }
  ]
})

const formRef = ref()
let form = ref({})
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let goodsRollUrl = '',
        goodsDetailUrl = ''
      if (form.value.goodsRollUrl?.length > 0) {
        goodsRollUrl = form.value.goodsRollUrl.map((item) => item?.fileUrl).join(',')
      }
      if (form.value.goodsDetailUrl?.length > 0) {
        goodsDetailUrl = form.value.goodsDetailUrl.map((item) => item?.fileUrl).join(',')
      }
      props
        .submitApi({
          ...form.value,
          goodsRollUrl,
          goodsDetailUrl,
          goodsId: props.data.goodsId
        })
        .then((response) => {
          loading.value = false
          if (response.resCode === '200') {
            ElMessage.success('完善成功')
            emit('onRefresh')
            close()
          }
        })
    }
  })
}
const goodsUrlRef = ref()
const goodsRollUrlRef = ref({})
const goodsDetailUrlRef = ref({})
const getDetail = () => {
  if (props.data?.goodsId || props.data?.fetchApi) {
    getGoods(props.data.goodsId).then((response) => {
      const obj = pick(response.data, [
        'goodsIntro',
        'goodsUrl',
        'goodsRollUrl',
        'goodsDetailUrl',
        'goodsId'
      ])
      form.value = obj
      nextTick(() => {
        if (response.data.goodsUrl) {
          goodsUrlRef.value.setFileList(response.data.goodsUrl)
        }

        if (response.data.goodsRollUrl) {
          const goodsRollUrl = response.data.goodsRollUrl
          goodsRollUrlRef.value?.setBannerList(goodsRollUrl)
        }
        if (response.data.goodsDetailUrl) {
          const goodsDetailUrl = response.data.goodsDetailUrl
          goodsDetailUrlRef.value?.setBannerList(goodsDetailUrl)
        }
      })
    })
  }
}
onBeforeMount(() => {
  getDetail()
})
</script>
