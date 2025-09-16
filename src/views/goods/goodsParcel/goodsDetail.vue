<template>
  <PageWrapLayout class="page">
    <div class="page-detail">
      <el-form
        class="my-form"
        ref="formRef"
        :model="form"
        :rules="rules"
        label-width="180px"
        :scroll-to-error="true"
        :disabled="['view', 'opeAudit', 'finAudit'].includes(type)"
      >
        <el-form-item label="组合品名称" prop="goodsName" class="input-required">
          <Input v-model="form.goodsName" placeholder="请输入组合品名称" />
        </el-form-item>

        <el-form-item ref="categoryValue" label="商品分类" prop="categoryValue">
          <el-cascader
            class="width-all"
            v-model="form.categoryValue"
            :options="categoryOptions"
            :props="categoryProps"
            @change="handleCategoryChange"
          />
        </el-form-item>

        <SelectParcelGoodsTable
          v-model="form.childGoodsList"
          @delSubgoods="delSubgoods"
          @addSubgoods="addSubgoods"
          @handleSubSkuSelect="handleSubSkuSelect"
          @goodsParcelCalcMoneyTotal="goodsParcelCalcMoneyTotal"
        />

        <el-form-item label="商品售价" prop="goodsSellPrice" class="input-required width-all">
          <Input
            v-model="form.goodsSellPrice"
            placeholder="请输入商品售价"
            @input="
              numberFn({
                data: form,
                name: `goodsSellPrice`
              })
            "
          />
        </el-form-item>

        <el-form-item
          label="一件代发结算价(转换前)"
          prop="goodsGroupOneSupPrice"
          class="input-required"
        >
          <Input
            v-model="form.goodsGroupOneSupPrice"
            :disabled="true"
            placeholder="请输入一件代发结算价(转换前)"
          />
        </el-form-item>

        <el-form-item
          label="一件代发成本价(转换后)"
          prop="goodsGroupOneCostPrice"
          class="input-required"
        >
          <Input
            v-model="form.goodsGroupOneCostPrice"
            :disabled="true"
            placeholder="请输入一件代发成本价(转换后)"
          />
        </el-form-item>

        <template v-if="type !== 'add'">
          <el-form-item label="配送范围" prop="regionIds" class="width-all">
            <CheckRegionsFormItem
              ref="regionIdsRef"
              v-model="form.regionIds"
              :disabled="true"
              :type="type"
            />
          </el-form-item>
          <el-form-item label="" prop="deliveryRemark">
            <Input
              :disabled="true"
              v-model="form.deliveryRemark"
              type="textarea"
              placeholder="请填写配送范围要求：如浙江舟山不发货"
            />
          </el-form-item>
        </template>

        <el-form-item
          ref="deliveryContent"
          label="发货内容"
          prop="deliveryContent"
          class="width-all"
        >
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

        <el-form-item label="商品提示" prop="goodsHint" class="width-all">
          <Input
            v-model="form.goodsHint"
            type="textarea"
            :rows="4"
            placeholder="请输入商品提示，该信息会在用户端商品详情显示"
          />
        </el-form-item>

        <el-form-item
          ref="goodsUrl"
          label="商品主图"
          prop="goodsUrl"
          class="input-required width-all"
        >
          <UploadPreviewButton
            v-model="form.goodsUrl"
            ref="goodsUrlRef"
            tips="商品主图背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中"
            @onSuccess="onValidate('goodsUrl')"
            :isNeedWhite="true"
          />
        </el-form-item>

        <el-form-item label="商品轮播图" prop="goodsRollUrl" class="input-required width-all">
          <image-drag
            :limit="5"
            :tips="bannerTips"
            v-model="form.goodsRollUrl"
            ref="goodsRollUrlRef"
            @onSuccess="onValidate('goodsRollUrl')"
          />
        </el-form-item>
        <el-form-item label="商品详情图" prop="goodsDetailUrl" class="input-required width-all">
          <image-drag
            :limit="30"
            :tips="detailTips"
            v-model="form.goodsDetailUrl"
            ref="goodsDetailUrlRef"
            @onSuccess="onValidate('goodsDetailUrl')"
          />
        </el-form-item>
      </el-form>
      <div class="fixed-dialog-footer" style="left: 15%">
        <el-button @click="close">关 闭</el-button>
        <el-button
          v-if="['add', 'edit'].includes(type)"
          type="primary"
          :loading="loading"
          @click="submitForm"
          >确 定</el-button
        >
      </div>
    </div>

    <template v-if="selectSonGoodsDialogVisible">
      <selectSonGoodsDialog
        :submitApi="perfectGoods"
        v-model="selectSonGoodsDialogVisible"
        @onSuccess="submitProjectGoods"
      />
    </template>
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
import {
  perfectGoods,
  queryGoodsGroupInfo,
  addGoodsParcel,
  updateGoodsParcel
} from '@/apis/goods/goodsParcel'
import { queryGoodsCategoryTree } from '@/apis/common'
import selectSonGoodsDialog from './selectSonGoodsDialog.vue'
import weixinGoodsDetailPreviewDialog from '@views/components/weixinGoodsDetailPreviewDialog.vue'
import CheckRegionsFormItem from '@components/CheckRegionsFormItem/index.vue'
import SelectParcelGoodsTable from '@views/components/selectParcelGoodsTable.vue'
import { computed, reactive, ref, nextTick, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateIs0, validateImage } = useCommonMixins()
import pick from 'lodash/pick'

const bannerTips =
  '商品展示图片，首张展示图片背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中，大小不超过2M'
const detailTips =
  '商品详情图片，图片尺寸为宽720*高不限(像素)，建议单张大小不超过2M，数量不超过30张，图片中必须包含商品名称、商品型号、商品配置/参数/明细等具体信息，食品和洗护用品要添加保质期，详情页中不得含有广告限制词，不符要求的商品审核一律不予通过'

const props = defineProps(['type', 'goodsId'])
const emit = defineEmits(['close', 'onRefresh'])
const onRefresh = () => {
  emit('close')
  emit('onRefresh')
}

const close = () => {
  emit('close')
}
const type = computed(() => props.type)
const regionIdsRef = ref()
const formRef = ref()
const categoryProps = {
  value: 'cid',
  label: 'cidName',
  children: 'chirldrenList'
}
const initForm = {
  // 拆分
  orderSplitType: 0,
  goodsGroupOneCostPrice: 0,
  goodsGroupOneSupPrice: 0,
  goodsType: 2,
  childGoodsList: [],
  goodsName: ''
}
let form = ref(initForm)
const initFormDefaultRef = ref(initForm)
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
  goodsSellPrice: [{ required: true, message: '请输入商品售价', trigger: 'blur' }],
  goodsGroupOneSupPrice: [
    { validator: validateIs0, message: '请输入一件代发结算价(转换前)', trigger: 'blur' }
  ],
  goodsGroupOneCostPrice: [
    { validator: validateIs0, message: '请输入一件代发成本价(转换后)', trigger: 'blur' }
  ],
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

const loading = ref(false)
const handleCategoryChange = (value) => {
  if (value) {
    if (value.length == 2) {
      form.value.cidOne = value[0]
      form.value.cidTwo = value[1]
    }
  }
}

const handleSubSkuSelect = (val, index) => {
  form.value.childGoodsList.forEach((item, idx) => {
    if (index === idx) {
      item.goodsSkuList.forEach((i) => {
        if (val === i.skuId) {
          form.value.childGoodsList[index].goodsStock = i.currentStock
          form.value.childGoodsList[index].cateVals = i.cateVals
        }
      })
    }
  })
}
// 商品类型为组合品计算商品价格
const goodsParcelCalcMoneyTotal = () => {
  nextTick(() => {
    if (form.value.childGoodsList.length) {
      let spuOneSupPrice = 0,
        spuOneCostPrice = 0
      form.value.childGoodsList.forEach((item, index) => {
        spuOneSupPrice =
          (parseFloat(spuOneSupPrice) * 1000 +
            item.skuNum * parseFloat(item.spuOneSupPrice) * 1000) /
          1000
        spuOneCostPrice =
          (parseFloat(spuOneCostPrice) * 1000 +
            item.skuNum * parseFloat(item.spuOneCostPrice) * 1000) /
          1000
      })
      form.value.goodsGroupOneSupPrice = spuOneSupPrice.toFixed(2)
      form.value.goodsGroupOneCostPrice = spuOneCostPrice.toFixed(2)
    } else {
      form.value.goodsGroupOneSupPrice = 0
      form.value.goodsGroupOneCostPrice = 0
    }
  })
}
const selectSonGoodsDialogVisible = ref(false)
const addSubgoods = () => {
  selectSonGoodsDialogVisible.value = true
}
const submitProjectGoods = (data) => {
  form.value.childGoodsList = form.value.childGoodsList.concat(data)
}
const delSubgoods = (index) => {
  form.value.childGoodsList.splice(index, 1)
  goodsParcelCalcMoneyTotal()
}
/** 提交按钮 */
const mallLoading = ref(false)
const submitForm = () => {
  const type = props.type
  formRef.value.validate((valid) => {
    if (valid) {
      let goodsRollUrl = '',
        goodsDetailUrl = ''
      if (form.value.goodsRollUrl.length > 0) {
        goodsRollUrl = form.value.goodsRollUrl.map((item) => item.fileUrl).join(',')
      }
      if (form.value.goodsDetailUrl.length > 0) {
        goodsDetailUrl = form.value.goodsDetailUrl.map((item) => item.fileUrl).join(',')
      }
      loading.value = true
      let func = updateGoodsParcel,
        msg = '修改成功'
      if (type === 'add') {
        func = addGoodsParcel
        msg = '新增成功'
      }

      func({
        ...form.value,
        childGoodsList: form.value.childGoodsList.map((item) => {
          const obj = pick(item, [
            'id',
            'skuId',
            'childGoodsId',
            'skuChooseStatus',
            'skuNum',
            'supName'
          ])
          return obj
        }),
        goodsRollUrl,
        goodsDetailUrl
      }).then((response) => {
        loading.value = false
        mallLoading.value = false
        if (response.resCode === '200') {
          ElMessage.success(msg)
          onRefresh()
        }
      })
    } else {
      console.log('valid', valid)
    }
  })
}

// 重置
const resetForm = () => {
  formRef.value?.resetFields()
  form.value = initFormDefaultRef.value
  console.log('resetForm', form.value.childGoodsList)
  goodsUrlRef.value?.setFileList('')
  goodsRollUrlRef.value?.setBannerList('')
  goodsDetailUrlRef.value?.setBannerList('')
}

const goodsUrlRef = ref()
const goodsRollUrlRef = ref()
const goodsDetailUrlRef = ref()
const getDetail = () => {
  const goodsId = props.goodsId
  if (!goodsId) return

  queryGoodsGroupInfo(goodsId).then((response) => {
    const _data = response.data
    form.value = {
      ..._data,
      goodsType: 2,
      categoryValue: _data?.cidTwo
        ? [_data?.cidOne, _data?.cidTwo]
        : _data?.cidOne
          ? [_data?.cidOne]
          : []
    }
    if (_data?.regionIds) {
      regionIdsRef.value?.setCheckIds(_data.regionIds)
    }

    nextTick(() => {
      if (_data?.goodsUrl) {
        goodsUrlRef.value.setFileList(_data.goodsUrl)
      }

      if (_data?.goodsRollUrl) {
        goodsRollUrlRef.value?.setBannerList(_data.goodsRollUrl)
      }
      if (_data?.goodsDetailUrl) {
        goodsDetailUrlRef.value?.setBannerList(_data.goodsDetailUrl)
      }
    })
  })
}
/** 查询分类列表 */
let categoryOptions = ref([])
const getCategoryListData = () => {
  return queryGoodsCategoryTree().then((response) => {
    if (response.resCode === '200') {
      categoryOptions.value = response.data.cateGoryTree
    }
  })
}

onMounted(async () => {
  await getCategoryListData()
  resetForm()
  if (props.type !== 'add') {
    resetForm()
    getDetail()
  }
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
