<template>
  <PageWrapLayout class="page">
    <div class="page-detail">
      <el-form
        class="my-form"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="200px"
        :disabled="type === 'view'"
        :scroll-to-error="true"
      >
        <el-form-item ref="goodsName" label="商品名称" prop="goodsName">
          <Input v-model="form.goodsName" placeholder="请输入商品名称" />
        </el-form-item>

        <el-form-item ref="categoryValue" label="商品分类" prop="categoryValue">
          <el-cascader
            v-model="form.categoryValue"
            :options="categoryOptions"
            :props="categoryProps"
            class="width-all"
          />
        </el-form-item>
        <template v-if="form.childGoodsList?.length > 0">
          <SelectParcelGoodsTable v-model="form.childGoodsList" :disabled="true"
        /></template>
        <el-form-item label="商品售价" prop="mallGoodsPrice" class="width-all">
          <Input
            v-model="form.mallGoodsPrice"
            placeholder="请输入商品售价"
            @input="
              numberFn({
                data: form,
                name: `mallGoodsPrice`
              })
            "
          />
        </el-form-item>
        <el-form-item label="一件代发结算价(转换前)" prop="oneSupPrice">
          <Input
            v-model="form.oneSupPrice"
            :disabled="true"
            placeholder="请输入一件代发结算价(转换前)"
          />
        </el-form-item>
        <el-form-item label="一件代发成本价(转换后)" prop="oneCostPrice">
          <Input
            v-model="form.oneCostPrice"
            :disabled="true"
            placeholder="请输入一件代发成本价(转换后)"
          />
        </el-form-item>
        <el-form-item label="发货内容" prop="deliveryContent" class="width-all">
          <Input
            v-model="form.deliveryContent"
            type="textarea"
            :rows="4"
            :disabled="true"
            placeholder="请输入发货内容"
          />
        </el-form-item>

        <el-form-item label="商品简介" prop="goodsIntro" class="width-all">
          <Input
            v-model="form.goodsIntro"
            type="textarea"
            :rows="4"
            placeholder="简述产品或者品牌的亮点，激发消费者购买欲，必须是80字以内，勿超！ "
          />
        </el-form-item>

        <el-form-item label="商品主图" prop="goodsUrl" class="width-all">
          <UploadPreviewButton
            v-model="form.goodsUrl"
            ref="goodsUrlRef"
            tips="商品主图背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中"
            @onSuccess="onValidate('goodsUrl')"
            :isNeedWhite="true"
          />
        </el-form-item>
        <el-form-item label="商品轮播图" prop="goodsRollUrl" class="width-all">
          <image-drag
            :limit="5"
            :tips="bannerTips"
            v-model="form.goodsRollUrl"
            ref="bannerImgRef"
            @onSuccess="onValidate('goodsRollUrl')"
          />
        </el-form-item>

        <el-form-item label="商品详情图" prop="goodsDetailUrl" class="width-all">
          <image-drag
            :limit="30"
            :tips="detailTips"
            v-model="form.goodsDetailUrl"
            ref="detailImgRef"
            @onSuccess="onValidate('goodsDetailUrl')"
          />
        </el-form-item>
      </el-form>
    </div>
    <template v-if="weixinGoodsDetailPreviewDialogVisible">
      <weixinGoodsDetailPreviewDialog
        detailImgStr="goodsDetailUrl"
        moreImgsrc="goodsRollUrl"
        v-model="weixinGoodsDetailPreviewDialogVisible"
        :data="form"
      />
    </template>
    <div class="preview-btn" @click="weixinGoodsDetailPreviewDialogVisible = true">
      效果<br />预览
    </div>
  </PageWrapLayout>
</template>
<script setup>
import { queryGoodsCategoryTree } from '@/apis/common'
import { queryBoxMallGoodsInfo } from '@/apis/gift/coupon'
import weixinGoodsDetailPreviewDialog from '@views/components/weixinGoodsDetailPreviewDialog.vue'
import SelectParcelGoodsTable from '@views/components/selectParcelGoodsTable.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateImage } = useCommonMixins()
import { computed, nextTick, reactive, ref, onMounted } from 'vue'

const props = defineProps(['type', 'mallGoodsId', 'getDetailApi'])

const bannerTips =
  '商品展示图片，首张展示图片背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中，大小不超过2M'
const detailTips =
  '商品详情图片，图片尺寸为宽720*高不限(像素)，建议单张大小不超过2M，数量不超过30张，图片中必须包含商品名称、商品型号、商品配置/参数/明细等具体信息，食品和洗护用品要添加保质期，详情页中不得含有广告限制词，不符要求的商品审核一律不予通过'

const categoryProps = {
  value: 'cid',
  label: 'cidName',
  children: 'chirldrenList'
}
const type = computed(() => props.type)

const formRef = ref()
const fullscreenLoading = ref(true)

const initForm = {
  // 拆分
  orderSplitType: 0,
  oneSupPrice: 0,
  oneCostPrice: 0,
  childGoodsList: []
}
const initFormDefaultRef = ref(initForm)
let form = ref(initForm)
const validateEmpty = (rule, value, callback) => {
  if (Array.isArray(value) && value[0] === 0) {
    callback(new Error('请选择商品分类'))
  } else {
    callback()
  }
}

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
const rules = reactive({
  goodsName: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  categoryValue: [
    { required: true, message: '请选择商品分类', trigger: 'change' },
    { validator: validateEmpty, trigger: 'change' }
  ],
  mallGoodsPrice: [{ required: true, message: '请输入商品售价', trigger: 'blur' }],
  oneSupPrice: [{ required: true, message: '请输入一件代发结算价(转换前)', trigger: 'blur' }],
  oneCostPrice: [{ required: true, message: '请输入一件代发成本价(转换后)', trigger: 'blur' }],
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

const goodsUrlRef = ref()
const bannerImgRef = ref({})
const detailImgRef = ref({})
const weixinGoodsDetailPreviewDialogVisible = ref(false)

/** 查询分类列表 */
let categoryOptions = ref([])
const getCategoryListData = () => {
  return queryGoodsCategoryTree().then((response) => {
    if (response.resCode === '200') {
      categoryOptions.value = response.data.cateGoryTree
    }
  })
}

const getDetail = () => {
  const mallGoodsId = props.mallGoodsId
  if (mallGoodsId) {
    fullscreenLoading.value = true

    let func = props.getDetailApi ? props.getDetailApi : queryBoxMallGoodsInfo
    func(mallGoodsId).then((response) => {
      fullscreenLoading.value = false
      if (response.resCode === '200') {
        form.value = {
          ...response.data,
          categoryValue: response.data.cidOne
            ? [response.data.cidOne, response.data.cidTwo]
            : [response.data.cidOne]
        }
        if (response.data.childGoodsList?.length) {
          form.value.childGoodsList = form.value.childGoodsList.map((item) => {
            return {
              ...item,
              skuId: item.skuId == 0 ? '' : item.skuId
            }
          })
        }
        nextTick(() => {
          if (response.data.goodsUrl) {
            goodsUrlRef.value.setFileList(response.data.goodsUrl)
          }

          if (response.data.goodsRollUrl) {
            bannerImgRef.value?.setBannerList(response.data.goodsRollUrl)
          }
          if (response.data.goodsDetailUrl) {
            detailImgRef.value?.setBannerList(response.data.goodsDetailUrl)
          }
        })
      }
    })
  }
}

// 重置
const resetForm = () => {
  formRef.value?.resetFields()
  form.value = initFormDefaultRef.value

  goodsUrlRef.value?.setFileList('')
  bannerImgRef.value?.setBannerList('')
  detailImgRef.value?.setBannerList('')
}

const init = async () => {
  await getCategoryListData()
  resetForm()
  if (props.type != 'add') {
    resetForm()
    getDetail()
  }
}

onMounted(() => {
  init()
})
</script>
<style lang="scss" scoped>
.page-detail {
  min-height: 700px;
  .my-form {
    background-color: #fff;
    padding: 24px;
    display: flex;
    flex-wrap: wrap;

    > .el-form-item {
      width: 50%;
      margin-right: 0 !important;
      align-items: flex-start;
      &.width-all {
        width: 100% !important;
      }
      &.flex-center {
        align-items: center;
      }
    }
    .flex-item {
      display: flex !important;
      flex-wrap: nowrap;
    }
  }
}
.flex {
  display: flex;
  align-items: flex-start;
  margin-bottom: 24px;

  .flex-1 {
    flex: 1;
  }
}
</style>
