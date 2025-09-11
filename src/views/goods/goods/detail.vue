<template>
  <PageWrapLayout class="page">
    <div class="page-detail page-single-goods">
      <div class="form_info_wrap">
        <el-form
          class="my-form"
          ref="formRef"
          :model="form"
          :rules="rules"
          label-width="210px"
          :scroll-to-error="true"
          :scroll-into-view-options="options"
        >
          <template v-if="form.goodsNo">
            <el-form-item ref="goodsNo" label="商品编码" prop="goodsNo">
              <Input v-model="form.goodsNo" placeholder="请输入商品编码" :disabled="true" />
            </el-form-item>
          </template>

          <el-form-item ref="goodsName" label="商品名称" prop="goodsName">
            <Input
              clearable
              v-model="form.goodsName"
              placeholder="请输入商品名称"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item ref="categoryValue" label="商品分类" prop="categoryValue">
            <el-cascader
              class="width-all"
              v-model="form.categoryValue"
              :options="categoryOptions"
              :props="categoryProps"
              @change="onChangeCategoryValue"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item label="商品品牌" prop="brandName">
            <AutoComplete
              v-model="form.brandName"
              placeholder="请输入品牌"
              @select="onSelectBrand"
              :suggestionsApi="queryBrandByName"
              valueKey="brandId"
              nameKey="brandName"
              arrayKey="brandList"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item ref="goodsType" label="商品类型" prop="goodsType">
            <el-radio-group
              v-model="form.goodsType"
              @change="onChangeGoodsType"
              :disabled="auditDisabledAndInfo"
            >
              <el-radio
                v-for="item in goodsTypeOptions.filter(
                  (key) => key.value !== '' && key.value !== 2
                )"
                :key="item.value"
                :value="item.value"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>

          <template v-if="form.goodsType == 1">
            <el-form-item label="选择电子券" prop="cardName" :rules="cardNameRules">
              <AutoComplete
                v-model="form.cardName"
                placeholder="请输入电子券模板"
                @select="onSelectCardTemps"
                :suggestionsApi="searchCardTemps"
                valueKey="cardTempId"
                nameKey="cardName"
                arrayKey="goodsCardList"
                :disabled="auditDisabledAndInfo"
              />
            </el-form-item>
          </template>

          <el-form-item ref="spuUseType" label="商品用途" prop="spuUseType">
            <el-radio-group v-model="form.spuUseType" :disabled="auditDisabledAndInfo">
              <el-radio
                v-for="item in spuUseTypeOptions.filter((key) => key.value !== '')"
                :key="item.value"
                :value="item.value"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>
          <el-form-item label="商品保质期" prop="shelfLife" class="flex-item flex-item-content">
            <Input
              v-model="form.shelfLife"
              @input="
                numberFn({
                  data: form,
                  name: `shelfLife`,
                  isInt: true
                })
              "
              clearable
              placeholder="请填写商品保质期"
              :disabled="auditDisabledAndInfo"
            />
            <el-radio-group
              v-model="form.shelfLifeUnit"
              style="width: 200px; margin-left: 40px; display: flex; flex-wrap: nowrap"
              :disabled="auditDisabledAndInfo"
            >
              <el-radio :value="0">天</el-radio>
              <el-radio :value="1">月</el-radio>
              <el-radio :value="2">年</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="生产日期" prop="produceDate">
            <el-date-picker
              class="width-all"
              v-model="form.produceDate"
              type="datetime"
              format="YYYY-MM-DD HH:mm:ss"
              value-format="YYYY-MM-DD HH:mm:ss"
              :default-time="getDefaultTime()"
              placeholder="选择生产日期"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item v-hasPermi="['project:detail:supName']" label="选择商家" prop="supName">
            <AutoComplete
              v-model="form.supName"
              placeholder="请输入商家"
              :suggestionsApi="searchSupplier"
              valueKey="supId"
              nameKey="supName"
              arrayKey="supplierList"
              @select="onSelectCompany"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item ref="goodsIntro" label="商品简介" prop="goodsIntro" class="width-all">
            <Input
              v-model="form.goodsIntro"
              type="textarea"
              :rows="4"
              placeholder="简述产品或者品牌的亮点，激发消费者购买欲，必须是80字以内，勿超！ "
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item ref="goodsHint" label="商品提示" prop="goodsHint" class="width-all">
            <Input
              v-model="form.goodsHint"
              type="textarea"
              :rows="4"
              placeholder="请输入商品提示，该信息会在用户端商品详情显示"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <template v-if="form.goodsType === 0">
            <div class="width-all">
              <SpecificationsFormItem
                ref="specificationsFormItemRef"
                v-model="form.cate"
                :labelWidth="210"
                @calcGoodsStock="calcGoodsStock"
                @setGoodsStock="setGoodsStock"
                :disabled="auditDisabledAndInfo"
              />
            </div>
            <template v-if="!form.cate || form.cate?.goodsSkuList.length === 0">
              <el-form-item
                label="商品条码"
                prop="barcode"
                class="input-required"
                :rules="[{ required: true, message: '请输入商品条码(69码)', trigger: 'blur' }]"
              >
                <Input
                  v-model="form.barcode"
                  placeholder="请输入商品条码"
                  :disabled="auditDisabledAndInfo"
                />
                <a
                  v-if="form.barcode"
                  target="_blank"
                  class="link check"
                  :href="
                    'https://www.gds.org.cn/#/barcodeList/index?type=barcode&keyword=' +
                    form.barcode
                  "
                  >校验</a
                >

                <div class="info">如单品无条形码则填写0，组合品无条形码则填写9</div>
              </el-form-item>
            </template>
          </template>
          <template v-if="form.goodsType === 1">
            <el-form-item label="商品规格" :class="form.goodsType === 0 ? 'input-required' : ''">
              <el-button class="goods-spec-add" type="primary" icon="plus" plain :disabled="true"
                >添加规格</el-button
              >
            </el-form-item>
            <el-form-item
              label="商品条码(69码)"
              prop="barcode"
              class="input-required"
              v-if="form.cate.goodsSkuList.length === 0"
            >
              <Input
                v-model="form.barcode"
                placeholder="请输入商品条码(69码)"
                :disabled="auditDisabledAndInfo"
              />
              <div class="info block">如单品无条形码则填写0，组合品无条形码则填写9</div>
            </el-form-item>
          </template>

          <el-form-item
            label="商品库存"
            prop="goodsStock"
            :rules="
              form.goodsType === 0
                ? [{ required: true, message: '请输入商品库存', trigger: 'blur' }]
                : []
            "
          >
            <Input
              v-model="form.goodsStock"
              @input="
                numberFn({
                  data: form,
                  name: `goodsStock`,
                  isInt: true
                })
              "
              placeholder="填写确保能够正常发货的商品库存数量"
              :disabled="isGoodsStock"
            />
          </el-form-item>

          <div class="width-all" style="margin-left: 120px; font-size: 14px; margin-bottom: 10px">
            <div class="red">提示：商品成本价=商品结算价/（1+商品税点%）*1.13</div>
          </div>

          <el-form-item label="商品价格类型" prop="priceType">
            <el-radio-group v-model="form.priceType" :disabled="auditDisabledAndPrice">
              <el-radio
                v-for="item in priceTypeOptions.filter((key) => key.value !== '')"
                :value="item.value"
                :key="item.value"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>

          <el-form-item label="价格备注" prop="priceRemark">
            <Input
              v-model="form.priceRemark"
              placeholder="请输入价格备注"
              :disabled="auditDisabledAndPrice"
            />
          </el-form-item>

          <template v-if="form.spuTaxType === 4 || hasAuth(['goods:detail:taxType'])">
            <el-form-item label="商品税点" prop="spuTaxType">
              <el-radio-group
                v-model="form.spuTaxType"
                @change="onChangespuTaxType"
                :disabled="auditDisabledAndPrice"
              >
                <el-radio v-for="item in spuTaxTypeOptions" :value="item.value" :key="item.value">{{
                  item.label
                }}</el-radio>
              </el-radio-group>
            </el-form-item>
          </template>
          <template v-else>
            <el-form-item label="商品税点" prop="spuTaxType">
              <el-radio-group
                v-model="form.spuTaxType"
                @change="onChangespuTaxType"
                :disabled="auditDisabledAndPrice"
              >
                <el-radio
                  :disabled="form.spuTaxType === 4"
                  v-for="item in spuTaxTypeOptions.filter((key) => key.value !== 4)"
                  :value="item.value"
                  :key="item.value"
                  >{{ item.label }}</el-radio
                >
              </el-radio-group>
            </el-form-item>
          </template>

          <el-form-item label="是否支持一件代发" prop="oneSendType">
            <el-radio-group
              v-model="form.oneSendType"
              @change="onChangeOneSendType"
              :disabled="auditDisabledAndPrice"
            >
              <el-radio
                :disabled="form.spuTaxType === 4"
                v-for="item in oneSendTypeOptions.filter((key) => key.value !== '')"
                :value="item.value"
                :key="item.value"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>

          <el-form-item label="集采结算价(转换前,不含运费)" prop="spuMtSupPrice" class="labelColor">
            <Input
              v-model="form.spuMtSupPrice"
              placeholder="请输入集采结算价(转换前，不含运费)"
              @input="
                numberFn({
                  data: form,
                  name: `spuMtSupPrice`
                })
              "
              @keyup="calcspuMtCostPriceMoney"
              :disabled="auditDisabledAndPrice"
            />
          </el-form-item>

          <el-form-item label="集采成本价(转换后)" prop="spuMtCostPrice">
            <Input
              v-model="form.spuMtCostPrice"
              :disabled="true"
              placeholder="请输入集采成本价(转换后)"
              @input="
                numberFn({
                  data: form,
                  name: `spuMtCostPrice`
                })
              "
            />
          </el-form-item>

          <el-form-item label="运费备注" prop="freightRemark" class="width-all">
            <Input
              v-model="form.freightRemark"
              placeholder="请输入运费备注"
              :disabled="auditDisabledAndPrice"
            />
          </el-form-item>

          <el-form-item
            ref="spuOneSupPrice"
            label="一件代发结算价(转换前)"
            prop="spuOneSupPrice"
            class="labelColor"
          >
            <Input
              v-model="form.spuOneSupPrice"
              placeholder="请输入商品一件代发结算价(转换前)"
              @input="
                numberFn({
                  data: form,
                  name: `spuOneSupPrice`
                })
              "
              @keyup="calcCostPriceMoney"
              :disabled="auditDisabledAndPrice"
            />
          </el-form-item>

          <el-form-item label="一件代发成本价(转换后)" prop="spuOneCostPrice">
            <Input
              v-model="form.spuOneCostPrice"
              :disabled="true"
              placeholder="请输入商品一件代发成本价(转换后)"
              @input="
                numberFn({
                  data: form,
                  name: `spuOneCostPrice`
                })
              "
            />
          </el-form-item>

          <el-form-item ref="goodsSellPrice" label="正常售价" prop="goodsSellPrice">
            <Input
              class="width-all"
              v-model="form.goodsSellPrice"
              placeholder="请输入商品正常售价"
              @input="
                numberFn({
                  data: form,
                  name: `goodsSellPrice`
                })
              "
              :disabled="auditDisabledAndPrice"
            />
          </el-form-item>

          <el-form-item ref="spuSuggestPrice" label="市场售价(建议售价)" prop="spuSuggestPrice">
            <Input
              v-model="form.spuSuggestPrice"
              placeholder="请输入商品市场售价(建议售价)"
              @input="
                numberFn({
                  data: form,
                  name: `spuSuggestPrice`
                })
              "
              :disabled="auditDisabledAndPrice"
            />
          </el-form-item>

          <el-form-item label="仓库属性" prop="isStockProduct">
            <el-radio-group v-model="form.isStockProduct" :disabled="auditDisabledAndInfo">
              <el-radio
                v-for="item in stockProductOptions.filter((item) => item.value !== '')"
                :key="item.value"
                :value="item.value"
                >{{ item.label }}</el-radio
              >
            </el-radio-group>
          </el-form-item>

          <template v-if="form.isStockProduct === 1">
            <el-form-item label="商品仓库" prop="goodsWarehouse" class="input-required">
              <Input
                v-model="form.goodsWarehouse"
                placeholder="请输入商品仓库"
                :disabled="auditDisabledAndInfo"
              />
            </el-form-item>
          </template>
          <template v-if="form.isStockProduct === 1">
            <el-form-item label="仓库备注" prop="warehouseRemark">
              <Input
                v-model="form.warehouseRemark"
                type="textarea"
                :rows="4"
                placeholder="请输入仓库备注"
                :disabled="auditDisabledAndInfo"
              />
            </el-form-item>
          </template>

          <el-form-item label="是否支持无理由退换" prop="isSupportRefund">
            <el-radio-group v-model="form.isSupportRefund" :disabled="auditDisabledAndInfo">
              <el-radio :value="0">支持</el-radio>
              <el-radio :value="1">不支持</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="单份发货物流单号数量" prop="deliveryNoNum">
            <Input
              v-model="form.deliveryNoNum"
              @input="
                numberFn({
                  data: form,
                  name: `deliveryNoNum`,
                  isInt: true,
                  min: 1
                })
              "
              placeholder="请输入单份发货物流单号数量"
              :disabled="auditDisabledAndInfo"
            />
            <p class="info">备注：该数量对应该商品的单份发货订单需上传的物流单号数量</p>
          </el-form-item>

          <el-form-item label="发货内容" prop="deliveryContent" class="width-all">
            <Input
              v-model="form.deliveryContent"
              type="textarea"
              :rows="4"
              placeholder="请输入发货内容"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item
            ref="deliveryTimeType"
            label="配送时间"
            prop="deliveryTimeType"
            class="width-all"
          >
            <div style="line-height: 26px; color: #999999; margin-bottom: 10px">
              1.时间段配送表示每天配送时间10:00-18:00(间隔2小时选择，如10:00-12:00)，买家须提前48小时预约，最长可预约30天内订单。<br />2.商家可根据商品需要进行选择是否配置此功能（如蛋糕类、鲜食类商品），商家配置此功能后，买家在购买时需要选择具体时间进行配送。
            </div>

            <el-radio-group
              v-model="form.deliveryTimeType"
              class="flex-wrap-row"
              :disabled="auditDisabledAndInfo"
            >
              <el-radio :value="0">不限</el-radio>
              <el-radio :value="1">时间段配送</el-radio>
            </el-radio-group>
          </el-form-item>

          <el-form-item label="配送范围" prop="deliveryRegionIds" class="input-required width-all">
            <CheckRegionsFormItem
              ref="deliveryRegionIdsRef"
              v-model="form.deliveryRegionIds"
              :type="type"
              @onChange="onChangeRegions"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>
          <el-form-item label="" prop="deliveryRemark">
            <Input
              v-model="form.deliveryRemark"
              type="textarea"
              placeholder="请填写配送范围要求：如浙江舟山不发货"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item label="商品发货地" prop="deliveryPlace" class="width-all">
            <Input
              v-model="form.deliveryPlace"
              placeholder="填写商品发货地"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item label="商品主图" prop="goodsUrl" class="width-all">
            <UploadPreviewButton
              v-model="form.goodsUrl"
              ref="goodsUrlRef"
              tips="商品主图背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中"
              @onSuccess="onValidate('goodsUrl')"
              :isNeedWhite="true"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item label="商品轮播图" prop="goodsRollUrl" class="width-all">
            <image-drag
              :limit="5"
              :tips="bannerTips"
              v-model="form.goodsRollUrl"
              ref="goodsRollUrlRef"
              @onSuccess="onValidate('goodsRollUrl')"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>
          <el-form-item label="商品详情图" prop="goodsDetailUrl" class="width-all">
            <image-drag
              :limit="30"
              :tips="detailTips"
              v-model="form.goodsDetailUrl"
              ref="goodsDetailUrlRef"
              @onSuccess="onValidate('goodsDetailUrl')"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>

          <el-form-item label="商品关键字" prop="spuKeyWord" class="width-all flex-center">
            <el-tag
              v-for="(tag, index) in form.spuKeyWord"
              :key="index"
              closable
              :disable-transitions="false"
              style="margin-right: 15px"
              @close="keywordClose(tag)"
              @keyup.enter="keywordClose(tag)"
            >
              {{ tag }}
            </el-tag>
            <Input
              v-if="keywordObj.inputVisible"
              placeholder="请输入"
              ref="saveKeywordInputRef"
              v-model="keywordObj.inputValue"
              class="input-new-tag"
              size="small"
              style="width: 150px"
              @blur="keywordInputConfirm(keywordObj.inputValue)"
            />
            <el-button
              v-if="!keywordObj.inputVisible"
              class="button-new-tag"
              size="small"
              @click="showKeywordInput()"
              :disabled="auditDisabledAndInfo"
              >+ 添加</el-button
            >
          </el-form-item>
          <el-form-item
            ref="salesPlatform"
            label="其他售卖平台"
            prop="salesPlatform"
            class="input-required"
          >
            <el-radio-group
              v-model="form.salesPlatform"
              @change="onSeletsalesPlatform"
              :disabled="auditDisabledAndInfo"
            >
              <el-radio :value="1">京东</el-radio>
              <el-radio :value="2">天猫</el-radio>
              <el-radio :value="0">无</el-radio>
              <el-radio :value="3">其他</el-radio>
            </el-radio-group>
          </el-form-item>
          <template v-if="form.salesPlatform == 3">
            <el-form-item
              label="其他售卖平台名称"
              prop="salesPlatformOther"
              :rules="[{ required: true, message: '请输入其他售卖平台', trigger: 'blur' }]"
            >
              <Input
                v-model="form.salesPlatformOther"
                placeholder="请输入其他售卖平台"
                :disabled="auditDisabledAndInfo"
              />
            </el-form-item>
          </template>
          <template v-if="form.salesPlatform !== 0">
            <el-form-item
              label="其他平台销量"
              prop="salesPlatformNum"
              :rules="[{ required: true, message: '请输入其他平台销量', trigger: 'blur' }]"
            >
              <Input
                v-model="form.salesPlatformNum"
                placeholder="请输入其他平台销量"
                :disabled="auditDisabledAndInfo"
                @input="
                  numberFn({
                    data: form,
                    name: 'salesPlatformNum',
                    isInt: true
                  })
                "
              />
            </el-form-item>

            <el-form-item
              label="其他平台售卖网址"
              prop="salesPlatformWebsite"
              :rules="[{ required: true, message: '请输入其他平台售卖网址', trigger: 'blur' }]"
            >
              <Input
                v-model="form.salesPlatformWebsite"
                placeholder="请输入其他平台售卖网址"
                :disabled="auditDisabledAndInfo"
              />
            </el-form-item>
          </template>
          <el-form-item label="其他备注" prop="otherRemark" class="width-all">
            <Input
              v-model="form.otherRemark"
              type="textarea"
              :rows="4"
              placeholder="请输入其他备注"
              :disabled="auditDisabledAndInfo"
            />
          </el-form-item>
        </el-form>
      </div>
      <div class="fixed-dialog-footer" id="fixedElement" style="left: 20%">
        <el-button @click="close">关 闭</el-button>
        <template v-if="['add', 'edit', 'copy', 'changeInfo', 'changePrice'].includes(type)">
          <el-button type="primary" :loading="loading" @click="submitForm">确 定</el-button>
        </template>

        <template v-if="['audit', 'firstAudit', 'auditGmo'].includes(type)">
          <el-button plain type="danger" @click="submitRefuse">驳 回</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">审 核</el-button>
        </template>
        <template v-if="['changeGoods'].includes(type)">
          <el-button type="primary" :loading="loading" @click="submitForm">申 请</el-button>
        </template>
      </div>
    </div>
    <template v-if="weixinGoodsDetailPreviewDialogVisible">
      <weixinGoodsDetailPreviewDialog
        detailImgStr="goodsDetailUrl"
        moreImgsrc="goodsRollUrl"
        v-model="weixinGoodsDetailPreviewDialogVisible"
        :data="{
          ...form,
          cateList: form.cate.cateList,
          goodsSkuList: form.cate.goodsSkuList
        }"
      />
    </template>
    <div class="preview-btn" @click="weixinGoodsDetailPreviewDialogVisible = true">
      效果<br />预览
    </div>
  </PageWrapLayout>
</template>
<script setup>
import {
  getGoods,
  copyGoods,
  addGoods,
  updateGoods,
  updateGoodsInfo,
  auditPassGoods,
  auditPricePassGoods,
  auditRefuseGoods,
  applyGoodsInfoChange,
  priceTypeOptions,
  oneSendTypeOptions,
  spuTaxTypeOptions,
  stockProductOptions
} from '@/apis/goods/goods'
import {
  queryBrandByName,
  queryGoodsCategoryTree,
  searchSupplier,
  searchCardTemps
} from '@/apis/common'
import { searchCountryByName2 } from '@/apis/applets/country'
import { goodsTypeOptions, spuUseTypeOptions } from '@/apis/gift/coupon'
import SpecificationsFormItem from '@components/SpecificationsFormItem/index.vue'
import CheckRegionsFormItem from '@components/CheckRegionsFormItem/index.vue'
import weixinGoodsDetailPreviewDialog from '@views/components/weixinGoodsDetailPreviewDialog.vue'
import { computed, reactive, ref, nextTick, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { calcGoodsPrice, getDefaultTime } from '@/utils'
import { isEmpty, isNull } from 'lodash'
const options = { behavior: 'smooth', inline: 'nearest', inlineOffset: -50 }
import useAuthStore from '@/stores/useAuthStore'
const userStore = useAuthStore()
const hasAuth = (value) => {
  const permissions = userStore.user?.perms || []
  return permissions.some((permission) => value.includes(permission))
}
const props = defineProps(['type', 'goodsId'])
const emit = defineEmits(['close', 'onRefresh'])

import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn, validateEmpty } = useCommonMixins()

const weixinGoodsDetailPreviewDialogVisible = ref(false)
const bannerTips =
  '商品展示图片，首张展示图片背景色必须为实物白底，尺寸必须为宽800*高800(像素)，大小要合适，占据页面分布的四分之三且居中，大小不超过2M'
const detailTips =
  '商品详情图片，图片尺寸为宽720*高不限(像素)，建议单张大小不超过2M，数量不超过30张，图片中必须包含商品名称、商品型号、商品配置/参数/明细等具体信息，食品和洗护用品要添加保质期，详情页中不得含有广告限制词，不符要求的商品审核一律不予通过'

const route = useRoute()
const type = computed(() => props.type)
const auditDisabledAndInfo = computed(() =>
  ['view', 'firstAudit', 'audit', 'changePrice'].includes(props.type)
)
const auditDisabledAndPrice = computed(() =>
  ['view', 'firstAudit', 'audit', 'changeInfo'].includes(props.type)
)

const deliveryRegionIdsRef = ref()
const onChangeRegions = (id, name) => {
  form.value.deliveryRegionIds = id
  form.value.deliveryRegionIdsName = name
}
const formRef = ref()
const categoryProps = {
  value: 'cid',
  label: 'cidName',
  children: 'chirldrenList'
}
const initCate = {
  cateList: [],
  goodsSkuList: []
}
const initForm = {
  categoryValue: [0],
  spuKeyWord: [],
  brandId: 0,
  goodsStock: 0,
  goodsType: 0,
  spuUseType: 1,
  isSupportRefund: 1,
  deliveryTimeType: 0,
  oneSendType: 2,
  salesPlatform: 1,
  priceType: 0,
  isStockProduct: 0,
  cate: initCate,
  shelfLifeUnit: 0,
  goodsSellPrice: 0,
  spuSuggestPrice: 0
}

let form = ref(initForm)
// 商品关键字
const keywordObj = ref({
  inputVisible: false,
  inputValue: ''
})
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

const onSelectBrand = (val) => {
  form.value.brandId = val.brandId
  form.value.brandName = val.brandName
}
const onSelectCardTemps = (val) => {
  form.value.cardTempId = val.cardTempId
  form.value.cardName = val.cardName
  if (val.availableNum) form.value.goodsStock = val.availableNum
}
const onSelectCompany = (val) => {
  form.value.supId = val.supId
  form.value.supName = val.supName
}

const onSelectCountry = (val) => {
  form.value.countryId = val.countryId
  form.value.zhCountryName = val.zhCountryName
}
const onSelectBrandCountry = (val) => {
  form.value.brandCountryId = val.countryId
  form.value.brandCountryZhName = val.zhCountryName
}
const cardNameRules = [
  {
    required: true,
    message: '请输入电子券模板',
    trigger: 'blur'
  }
]
const spuOneSupPriceRule = [
  { required: true, message: '请输入一件代发结算价(转换前)', trigger: 'blur' }
]
const costPriceRule = [{ required: true, message: '一件代发结算价(转换前)', trigger: 'blur' }]

const rules = reactive({
  goodsName: [{ required: true, message: '请输入商品名称', trigger: 'blur' }],
  goodsType: [{ required: true, message: '请选择商品类型', trigger: 'change' }],
  spuUseType: [{ required: true, message: '请选择商品用途', trigger: 'change' }],
  spuTaxType: [{ required: true, message: '请选择商品税点', trigger: 'change' }],
  priceType: [{ required: true, message: '请选择商品价格类型', trigger: 'change' }],
  oneSendType: [{ required: true, message: '是否支持一件代发', trigger: 'change' }],
  spuMtCostPrice: [{ required: true, message: '集采成本价(转换后)不能为空', trigger: 'blur' }],
  deliveryNoNum: [
    {
      required: true,
      validator: validateEmpty,
      message: '请输入单份发货物流单号数量',
      trigger: 'blur'
    }
  ],
  categoryValue: [
    { required: true, message: '请选择商品分类', trigger: 'change' },
    { validator: validateEmptyType, trigger: 'change' }
  ],
  cardName: [],
  supName: [
    {
      required: true,
      message: '请选择商家',
      trigger: 'blur'
    }
  ],

  spuMtSupPrice: [
    { required: true, message: '请输入集采结算价(转换前,不含运费)', trigger: 'blur' }
  ],
  spuOneSupPrice: [],
  spuOneCostPrice: [],
  isStockProduct: [{ required: true, message: '请选择仓库属性', trigger: 'blur' }]
})
const onSeletsalesPlatform = (val) => {
  form.value.salesPlatformNum = undefined
  form.value.salesPlatformWebsite = undefined
}

const onChangeOneSendType = (v) => {
  if (v === 1) {
    rules.spuOneSupPrice = spuOneSupPriceRule
    rules.spuOneCostPrice = costPriceRule
  }
  if (v === 2) {
    rules.spuOneSupPrice = []
    rules.spuOneCostPrice = []
  }
}

// 选择电子券
const onChangeGoodsType = (v) => {
  onSelectCardTemps({})
  if (v == 0) {
    isGoodsStock.value = false
  } else {
    form.value.goodsStock = 0
    isGoodsStock.value = true
  }
}

const loading = ref(false)

// 规格相关
const isGoodsStock = ref(false)

const calcGoodsStock = (v) => {
  form.value.goodsStock = v
  formRef.value?.validateField('goodsStock')
}

const setGoodsStock = (v) => {
  isGoodsStock.value = v
}

// 价格选择商品税点
const onChangespuTaxType = (v) => {
  nextTick(() => {
    calcCostPriceMoney()
    calcspuMtCostPriceMoney()
  })
}

// 计算一件代发成本价
const calcCostPriceMoney = (v) => {
  if (form.value.goodsType !== 2 && form.value.spuOneSupPrice) {
    form.value.spuOneCostPrice = calcGoodsPrice(form.value.spuOneSupPrice, form.value.spuTaxType)
  }
}
// 计算集采成本价
const calcspuMtCostPriceMoney = (v) => {
  if (form.value.spuMtSupPrice) {
    form.value.spuMtCostPrice = calcGoodsPrice(form.value.spuMtSupPrice, form.value.spuTaxType)
  }
}
// 添加关键字
const saveKeywordInputRef = ref()
const keywordInputConfirm = (val) => {
  if (!val) {
    ElMessage.error('请填写关键字')
    return
  }
  form.value.spuKeyWord.push(val)
  keywordObj.value.inputVisible = false
  keywordObj.value.inputValue = ''
}
const keywordClose = (tag) => {
  form.value.spuKeyWord.splice(form.value.spuKeyWord.indexOf(tag), 1)
}
const showKeywordInput = () => {
  keywordObj.value.inputVisible = true
  nextTick(() => {
    saveKeywordInputRef.value.focus()
  })
}

const onRefresh = () => {
  emit('close')
  emit('onRefresh')
}

const close = () => {
  emit('close')
}

const showValidateHeight = ref(false)
/** 提交按钮 */
const onSubmit = () => {
  const type = route.query.type || props.type
  const { cate, categoryValue, barcode, spuKeyWord, ...formData } = form.value
  const hasSkuStock = cate.goodsSkuList.find((item) => !!item?.cateVals)
  if (!hasSkuStock) {
    formData.barcode = barcode
  }

  formData.goodsSkuList = form.value.cate.goodsSkuList
  formData.cateList = form.value.cate.cateList
  console.log('submit!', formData)

  if (categoryValue.length > 0) {
    formData.cidOne = categoryValue[0]
    if (categoryValue.length == 2) {
      formData.cidTwo = categoryValue[1]
    }
  }

  if (spuKeyWord) {
    formData.spuKeyWord = spuKeyWord.toString()
  }
  ;['goodsSellPrice', 'spuSuggestPrice'].forEach((item) => {
    if (isNull(formData[item]) || !formData[item]) {
      formData[item] = 0
    }
  })

  let func
  let msg = ''
  if (form.value.goodsId != undefined) {
    if (type === 'edit') {
      func = updateGoods
      msg = '修改成功'
    } else if (type === 'audit') {
      func = auditPassGoods
      msg = '审核成功'
    } else if (type === 'firstAudit') {
      func = auditPricePassGoods
      msg = '审核成功'
    } else if (type === 'copy') {
      func = addGoods
      msg = '复制成功'
    } else if (type === 'changeGoods') {
      func = applyGoodsInfoChange
    } else {
      func = updateGoodsInfo
      msg = '编辑成功'
    }
  } else {
    func = addGoods
    msg = '新增成功'
  }
  if (form.value.goodsRollUrl?.length > 0) {
    formData.goodsRollUrl = form.value.goodsRollUrl.map((item) => item?.fileUrl).join(',')
  } else {
    formData.goodsRollUrl = ''
  }
  if (form.value.goodsDetailUrl?.length > 0) {
    formData.goodsDetailUrl = form.value.goodsDetailUrl.map((item) => item?.fileUrl).join(',')
  } else {
    formData.goodsDetailUrl = ''
  }

  if (type === 'changeGoods') {
    ElMessageBox.prompt('', '申请备注', {
      confirmButtonText: '提交',
      cancelButtonText: '取消',
      inputPlaceholder: '请输入申请备注',
      inputType: 'textarea'
    }).then(({ value }) => {
      func({
        ...formData,
        applyRemark: value
      }).then((response) => {
        if (response.resCode === '200') {
          ElMessage.success('商品变更申请成功')
          onRefresh()
        }
      })
    })
    return
  }
  loading.value = true
  func(formData).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      ElMessage.success(msg)
      onRefresh()
    }
  })
}
const submitForm = () => {
  console.log('formData', form.value)

  formRef.value.validate((valid) => {
    if (valid) {
      const hasSkuStock = form.value.cate.goodsSkuList.find((item) => !!item?.cateVals)

      if (!hasSkuStock && form.value.goodsType === 0 && form.value.cate.cateList?.length > 0) {
        ElMessage.error('请填写商品规格值')
        return
      }
      onSubmit()
    }
  })
}
// 审核驳回
const submitRefuse = () => {
  const type = route.query.type || props.type
  ElMessageBox.prompt('', '审核驳回', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入审核驳回理由',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      goodsId: form.value.goodsId,
      goodsAuditType: type === 'firstAudit' ? 1 : 2,
      operateRemark: value
    }
    let func = auditRefuseGoods

    func(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('审核驳回成功')
        onRefresh()
      }
    })
  })
}
// 重置
const specificationsFormItemRef = ref()
const goodsUrlRef = ref()
const goodsRollUrlRef = ref()
const goodsDetailUrlRef = ref()
const getDetail = () => {
  const type = route.query.type || props.type
  const goodsId = route.query.goodsId || props.goodsId
  let func
  if (type === 'copy') {
    func = copyGoods
  } else {
    func = getGoods
  }
  if (!goodsId) return
  func(goodsId).then((response) => {
    const data = response.data || {}
    const cate = {
      cateList: data.cateList || [],
      goodsSkuList: data.goodsSkuList || []
    }
    const categoryValue = data.cidTwo ? [data.cidOne, data.cidTwo] : [data.cidOne]
    form.value = {
      ...data,
      spuKeyWord: data?.spuKeyWord ? data.spuKeyWord.split(',') : [],
      categoryValue,
      cate
    }
    console.log('cate', cate)
    console.log('categoryValue', categoryValue)
    specificationsFormItemRef.value.setDefaultValue(cate)

    if (data?.goodsType === 0) {
      isGoodsStock.value = form.value.cate.cateList.length > 0
    }
    if (data?.goodsType === 1) {
      isGoodsStock.value = true
    }
    if (data.oneSendType) {
      onChangeOneSendType(data.oneSendType)
    }

    if (data?.deliveryRegionIds) {
      deliveryRegionIdsRef.value?.setCheckIds(data.deliveryRegionIds)
    }

    nextTick(() => {
      if (data?.goodsUrl) {
        goodsUrlRef.value.setFileList(data.goodsUrl)
      }

      if (data?.goodsRollUrl) {
        goodsRollUrlRef.value?.setBannerList(data.goodsRollUrl)
      }
      if (data?.goodsDetailUrl) {
        goodsDetailUrlRef.value?.setBannerList(data.goodsDetailUrl)
      }
    })
  })
}
const onChangeCategoryValue = (v) => {
  if (v) {
    form.value.cidOne = v[0]
    const _cidOneObj = categoryOptions.value.find((item) => item.cid === v?.[0])
    form.value.cidOneName = _cidOneObj.cidName
    if (v.length == 2) {
      form.value.cidTwo = v[1]
      const _cidTwoObj = _cidOneObj.chirldrenList.find((item) => item.cid === v?.[1])
      form.value.cidTwoName = _cidTwoObj.cidName
    }
  }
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
  .goods-spec {
    width: 230px;
    text-align: right;
    line-height: 32px;
    padding: 0 12px 0 0;
    font-size: 14px;
    font-weight: 700;
    color: var(--el-text-color-regular);
  }
  .flex-1 {
    flex: 1;
  }
  &.flex-left {
    margin: 0;
  }
}
.she-flex {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
}
.check {
  position: absolute;
  right: 10px;
  top: 0;
}

.flex-left {
  width: 100px;
  line-height: 50px;
  word-break: keep-all;
  cursor: pointer;
  text-align: center;
}
.my-form {
  .info {
    color: rgb(255, 73, 73);
    font-size: 12px;
    line-height: 20px;
  }

  .goods-spec .goods-spec-add {
    margin-right: 15px;
  }

  .goods-container .button-new-tag {
    height: 32px;
    line-height: 30px;
    padding-top: 0;
    padding-bottom: 0;
  }

  .goods-container .input-new-tag {
    width: 90px;
    margin-right: 10px;
    vertical-align: bottom;
  }

  .goods-container .el-tag {
    margin-right: 10px;
  }

  .goods-container .goods-content {
    margin-bottom: 10px;
    padding: 18px 18px 0;
    background-color: #f6f7fb;
  }
  .goods-container:last-child .goods-content {
    margin-bottom: 0;
  }

  .goods-content .goods-content-box {
    display: flex;
    align-items: center;
  }

  .goods-content-box .goods-content-left {
    flex: 1;
  }
  .footer-height {
    height: 80px;
    opacity: 0;
  }
}
</style>
<style lang="scss">
.page-single-goods {
  .my-form {
    .flex-item-content .el-form-item__content {
      display: flex !important;
      flex-wrap: nowrap;
      align-items: center;
    }
  }
}

@media screen and (max-width: 1024px) {
  .page-single-goods .my-form > .el-form-item {
    width: 100% !important;
  }
}
</style>
