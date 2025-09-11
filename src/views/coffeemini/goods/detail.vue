<template>
  <PageWrapLayout class="page">
    <div class="page-detail">
      <el-form
        class="my-form"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="200px"
        :scroll-to-error="true"
        :disabled="['view'].includes(type)"
      >
        <el-form-item ref="goodsName" label="商品名称" prop="goodsName">
          <Input v-model="form.goodsName" placeholder="请输入商品名称" :disabled="true" />
        </el-form-item>
        <el-form-item
          ref="categoryValue"
          label="商品分类"
          class="input-required"
          prop="categoryValue"
        >
          <el-cascader
            v-model="form.categoryValue"
            :options="categoryOptions"
            :props="categoryProps"
            @change="handleCategoryChange"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item label="商品售价" prop="mallGoodsPrice">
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
        <el-form-item ref="mallGoodsLicenseNotes" label="商品授权提示" prop="mallGoodsLicenseNotes">
          <Input v-model="form.mallGoodsLicenseNotes" placeholder="请输入商品授权提示" />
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
        <el-form-item label="发货内容" prop="deliveryContent">
          <Input
            v-model="form.deliveryContent"
            type="textarea"
            :rows="4"
            :disabled="true"
            placeholder="请输入发货内容"
          />
        </el-form-item>
        <el-form-item ref="goodsIntro" label="商品简介" prop="goodsIntro">
          <Input
            :disabled="true"
            v-model="form.goodsIntro"
            type="textarea"
            :rows="4"
            placeholder="简述产品或者品牌的亮点，激发消费者购买欲，必须是80字以内，勿超！ "
          />
        </el-form-item>
        <el-form-item
          ref="goodsUrl"
          label="商品主图"
          prop="goodsUrl"
          class="input-required width-all"
        >
          <UploadPreviewButton
            :disabled="true"
            v-model="form.goodsUrl"
            ref="goodsUrlRef"
            tips="商品主图背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中"
            @onSuccess="onValidate('goodsUrl')"
            :isNeedWhite="true"
          />
        </el-form-item>

        <el-form-item label="商品轮播图" prop="goodsRollUrl" class="input-required width-all">
          <image-drag
            :disabled="true"
            :limit="5"
            :tips="bannerTips"
            v-model="form.goodsRollUrl"
            ref="goodsRollUrlRef"
            @onSuccess="onValidate('goodsRollUrl')"
          />
        </el-form-item>
        <el-form-item label="商品详情图" prop="goodsDetailUrl" class="input-required width-all">
          <image-drag
            :disabled="true"
            :limit="30"
            :tips="detailTips"
            v-model="form.goodsDetailUrl"
            ref="goodsDetailUrlRef"
            @onSuccess="onValidate('goodsDetailUrl')"
          />
        </el-form-item>
      </el-form>
      <div class="fixed-dialog-footer" style="left: 20%">
        <el-button @click="close">关 闭</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submitForm"
          >确 定</el-button
        >
      </div>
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
import { getMallGoodsInfo, updateMallGoods } from '@/apis/coffeemini/goods'
import { getTreeCategoryList } from '@/apis/coffeemini/category'
import weixinGoodsDetailPreviewDialog from '@views/components/weixinGoodsDetailPreviewDialog.vue'
import { reactive, ref, nextTick, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
import pick from 'lodash/pick'

const { numberFn, validateImage } = useCommonMixins()

const bannerTips =
  '商品展示图片，首张展示图片背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中，大小不超过2M'
const detailTips =
  '商品详情图片，图片尺寸为宽720*高不限(像素)，建议单张大小不超过2M，数量不超过30张，图片中必须包含商品名称、商品型号、商品配置/参数/明细等具体信息，食品和洗护用品要添加保质期，详情页中不得含有广告限制词，不符要求的商品审核一律不予通过'

const props = defineProps(['type', 'mallGoodsId', 'editApi', 'fetchApi'])
const emit = defineEmits(['close', 'onRefresh'])
const onRefresh = () => {
  emit('close')
  emit('onRefresh')
}

const close = () => {
  emit('close')
}
const formRef = ref()
const categoryProps = {
  value: 'miniCid',
  label: 'name',
  children: 'children'
}
const initForm = {}
let form = ref(initForm)
const weixinGoodsDetailPreviewDialogVisible = ref(false)

const validateEmptyType = (rule, value, callback) => {
  if (Array.isArray(value) && value[0] === 0) {
    callback(new Error('请选择商品分类'))
  } else {
    callback()
  }
}
const onValidate = (name) => {
  formRef.value.validateField(name)
}
const rules = reactive({
  goodsName: [{ required: true, message: '请输入组合品名称', trigger: 'blur' }],
  categoryValue: [
    { required: true, message: '请选择商品分类', trigger: 'change' },
    { validator: validateEmptyType, trigger: 'change' }
  ],
  mallGoodsPrice: [{ required: true, message: '请输入商品售价', trigger: 'blur' }],
  // goodsIntro: [{ validator: validateEmpty, message: '请输入商品简介', trigger: 'blur' }],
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

const handleCategoryChange = (value) => {
  if (value) {
    if (value.length == 2) {
      form.value.miniCidOne = value[0]
      form.value.miniCidTwo = value[1]
    }
  }
}

/** 提交按钮 */
const loading = ref(false)
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      const obj = pick(form.value, [
        'mallGoodsId',
        'miniCidOne',
        'miniCidTwo',
        'mallGoodsPrice',
        'mallGoodsLicenseNotes'
      ])
      let func = props.editApi ? props.editApi : updateMallGoods
      func(obj).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          ElMessage.success('修改成功')
          onRefresh()
        }
      })
    } else {
      console.log('valid', valid)
    }
  })
}

const goodsUrlRef = ref()
const goodsRollUrlRef = ref()
const goodsDetailUrlRef = ref()
const getDetail = () => {
  let func = props.fetchApi ? props.fetchApi : getMallGoodsInfo
  func(props.mallGoodsId).then((response) => {
    form.value = {
      ...response.data,
      categoryValue: response.data?.miniCidTwo
        ? [response.data?.miniCidOne, response.data?.miniCidTwo]
        : [response.data?.miniCidOne]
    }

    nextTick(() => {
      if (response.data?.goodsUrl) {
        goodsUrlRef.value.setFileList(response.data.goodsUrl)
      }

      if (response.data?.goodsRollUrl) {
        goodsRollUrlRef.value?.setBannerList(response.data.goodsRollUrl)
      }
      if (response.data?.goodsDetailUrl) {
        goodsDetailUrlRef.value?.setBannerList(response.data.goodsDetailUrl)
      }
    })
  })
}

/** 查询分类列表 */
const categoryOptions = ref()
const getCategoryListData = () => {
  getTreeCategoryList().then((response) => {
    categoryOptions.value = response.data
  })
}

onMounted(() => {
  getCategoryListData()
  getDetail()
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
.log {
  background-color: #f5f7fa;
  border: 1px solid #dfe4ed;
  color: #303030;
  padding: 5px 15px;
  display: block;
  line-height: 1.5;
  border-radius: 4px;
  white-space: pre-wrap;
  min-height: 70px;
  width: 100%;
}
.see-pro {
  display: block;
  cursor: pointer;
  color: #4d88fe;
}
.ell {
  width: 260px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
