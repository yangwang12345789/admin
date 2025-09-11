<template>
  <el-drawer
    :key="drawerKey"
    direction="rtl"
    :model-value="modelValue"
    size="80%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">{{
          type === 'view'
            ? '订单详情'
            : type === 'send'
              ? '发货'
              : type === 'ptRefund'
                ? '退款'
                : '修改物流'
        }}</span>
        <span class="name">{{ form.goodsName }}</span>
        <span>{{ form.goodsNo }}</span>
      </div>
    </template>
    <template #default>
      <div class="detail-card detail-header">
        <div class="left">
          <img :src="form.goodsUrl" />
        </div>
        <el-row class="right">
          <el-col :span="24" class="title">{{ form.goodsName }}</el-col>

          <el-col :span="6">商品编码：{{ form.goodsNo || '-' }}</el-col>
          <el-col :span="6">发货数量：{{ form.odNum || '-' }}</el-col>
          <el-col v-if="form.orderSource !== 7" :span="6"
            >单件结算价：{{ form.goodsOneSupPrice || '-' }}</el-col
          >
          <el-col :span="6">商品条码：{{ form.skuBarcode || '-' }}</el-col>
          <el-col :span="6">商品外部编码：{{ form.otherGoodsNo || '-' }}</el-col>

          <el-col :span="6">规格：{{ form.cateVals }}</el-col>
          <el-col v-if="form.orderSource !== 7" :span="6" v-hasPermi="['project:detail:supName']"
            >供应商：{{ form.supName }}
            {{ form.childSupName ? `/${form.childSupName}` : '' }}</el-col
          >
          <el-col v-if="form.orderSource !== 7" :span="6">采购员：{{ form.cgName || '-' }}</el-col>
          <el-col :span="6" v-show="form.deliveryTime"
            >配送时间：{{ form.deliveryTime || '-' }}</el-col
          >
          <el-col :span="24">
            <span class="danger">发货内容：</span><span>{{ form.deliveryContent || '-' }}</span>
          </el-col>
          <el-col :span="24">商品简介：{{ form.goodsIntro || '-' }}</el-col>
        </el-row>
      </div>

      <div class="detail-card">
        <el-descriptions :column="3" border>
          <el-descriptions-item label="发货单号：">{{ form.odNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="兑换单号：">{{ form.orderNo || '-' }}</el-descriptions-item>
          <el-descriptions-item label="兑换商品编码：">{{
            form.exchangeGoodsNo || '-'
          }}</el-descriptions-item>
          <el-descriptions-item label="兑换商品名称：">{{
            form.exchangeGoodsName
          }}</el-descriptions-item>
          <el-descriptions-item label="兑换商品数量：">{{
            form.orderNum || '-'
          }}</el-descriptions-item>
          <el-descriptions-item label="兑换商品售价：">{{
            form.goodsSellPrice
          }}</el-descriptions-item>
          <el-descriptions-item label="兑换商品类型：">
            <span v-if="form.goodsType !== ''">{{
              goodsTypeOptionsMapping.get(form.goodsType)?.label
            }}</span>
          </el-descriptions-item>
          <el-descriptions-item label="电子券卡号：">{{ form.cardNo || '-' }}</el-descriptions-item>

          <el-descriptions-item label="订单来源：">
            <b v-if="form.orderSource !== ''">{{
              orderSourceOptionsMapping.get(form.orderSource)?.label || '-'
            }}</b>
          </el-descriptions-item>

          <el-descriptions-item label="来源详情：">
            {{ form.orderSourceInfo }}
          </el-descriptions-item>

          <el-descriptions-item label="商城名称：">{{ form.mallName || '-' }}</el-descriptions-item>
          <el-descriptions-item label="订单总价：">{{
            form.orderTotalPrice || '-'
          }}</el-descriptions-item>

          <el-descriptions-item v-if="form.orderSource === 7" label="供货价：">{{
            form.distributorCostPrice || '-'
          }}</el-descriptions-item>
          <el-descriptions-item label="付款方式：">
            <span v-if="form.paymentMethod >= 0">{{
              paymentMethodOptionsMapping.get(form.paymentMethod)?.label
            }}</span>
            <span v-else>-</span>
          </el-descriptions-item>
          <el-descriptions-item label="付款金额：">
            <em v-if="form.paymentMethod == 0">礼豆{{ form.giftMoney }}</em>
            <em v-if="form.paymentMethod == 1">微信{{ form.wxMoney }}元</em>
            <em v-if="form.paymentMethod == 2"
              >礼豆{{ form.giftMoney }} + 微信{{ form.wxMoney }}元</em
            >
            <em v-if="form.paymentMethod == 3">积分{{ form.pointMoney }}</em>
            <em v-if="form.paymentMethod == 4">用户余额{{ form.userMoney }}</em>
            <em v-if="form.paymentMethod == 5"
              >用户余额{{ form.userMoney }} + 微信{{ form.wxMoney }}元</em
            >
            <em v-if="form.paymentMethod == 6">积分{{ form.pointMoney }}</em>
            <em v-if="form.paymentMethod == 7">兑换卡{{ form.payMoney }}</em>
          </el-descriptions-item>
          <el-descriptions-item label="交易单号：">{{ form.payNo || '-' }}</el-descriptions-item>

          <el-descriptions-item v-if="form.orderSource !== 7" label="项目编号：">{{
            form.projectNo || '-'
          }}</el-descriptions-item>
          <el-descriptions-item v-if="form.orderSource !== 7" label="项目名称：">{{
            form.projectName || '-'
          }}</el-descriptions-item>
          <el-descriptions-item v-if="form.orderSource !== 7" label="项目付款方式：">
            <em v-if="form.projectPaymentType !== ''">{{
              projectSettlementTypeOptionsMapping.get(form.projectPaymentType)?.label || '-'
            }}</em>
          </el-descriptions-item>
          <el-descriptions-item label="收货人姓名：">{{ form.name || '-' }}</el-descriptions-item>
          <el-descriptions-item label="联系手机号：">{{ form.mobile || '-' }}</el-descriptions-item>
          <el-descriptions-item label="收货地址：" :span="2">
            {{ form.address || '-' }}
          </el-descriptions-item>

          <el-descriptions-item label="外部订单客户名称：">
            {{ form.customerName || '-' }}
          </el-descriptions-item>
          <el-descriptions-item label="外部订单号：">
            {{ form.thrOrderNo || '-' }}
          </el-descriptions-item>
          <!-- 礼券编号： 提货券券号：-->
          <el-descriptions-item
            :label="orderSourceOptionsMapping.get(form.orderSource)?.detailText + '：'"
          >
            {{ form.orderUserSignage || '-' }}
          </el-descriptions-item>

          <el-descriptions-item label="订单状态：">
            <b v-if="form.odStatus !== ''">{{
              orderStatusOptionsMapping.get(form.odStatus)?.label || '-'
            }}</b>
          </el-descriptions-item>

          <el-descriptions-item label="订单备注：" :span="2">
            {{ form.orderRemark || '-' }}
          </el-descriptions-item>

          <el-descriptions-item label="下单时间：">{{
            form.orderTime || '-'
          }}</el-descriptions-item>
          <el-descriptions-item label="发货时间：">{{ form.sendTime || '-' }}</el-descriptions-item>
          <el-descriptions-item label="签收时间：">{{
            form.logisticsList?.[0]?.logisticsReceiptTime || '-'
          }}</el-descriptions-item>

          <el-descriptions-item label="退款状态：">
            <b v-if="form.refundStatus !== ''">{{
              refundStatusOptionsMapping.get(form.refundStatus)?.label || '-'
            }}</b>
          </el-descriptions-item>
          <el-descriptions-item label="退款原因：" :span="2">
            {{ form.refundApplyRemark || '-' }}
          </el-descriptions-item>
          <el-descriptions-item
            v-if="[1, 4].includes(form.refundStatus)"
            label="退款驳回原因："
            :span="2"
          >
            {{ form.refundRefuseApplyRemark || '-' }}
          </el-descriptions-item>
          <el-descriptions-item v-if="form.odStatus == 4" label="退款金额：">
            <em v-if="form.paymentMethod == 0">礼豆{{ form.refundGiftMoney }}</em>
            <em v-if="form.paymentMethod == 1">微信{{ form.refundWxMoney }}元</em>
            <em v-if="form.paymentMethod == 2"
              >礼豆{{ form.refundGiftMoney }} + 微信{{ form.refundWxMoney }}元</em
            >
            <em v-if="form.paymentMethod == 3">积分{{ form.refundPointMoney }}</em>
            <em v-if="form.paymentMethod == 4"
              >用户余额{{
                form.orderSource !== 3 ? form.refundJarliUserMoney : form.refundCoffeeUserMoney
              }}</em
            >
            <em v-if="form.paymentMethod == 5"
              >用户余额{{
                form.orderSource !== 3 ? form.refundJarliUserMoney : form.refundCoffeeUserMoney
              }}
              + 微信{{ form.refundWxMoney }}元</em
            >
            <em v-if="form.paymentMethod == 6">积分{{ form.refundPointMoney }}</em>
          </el-descriptions-item>

          <el-descriptions-item label="售后状态：">
            <b v-if="form.afterSalesStatus !== ''">{{
              afterSalesStatusOptionsMapping.get(form.afterSalesStatus)?.label || '-'
            }}</b>
          </el-descriptions-item>
          <el-descriptions-item label="售后类型：">{{
            form.afterSalesContent || '-'
          }}</el-descriptions-item>
          <el-descriptions-item label="售后处理时间：">{{
            form.afterSalesTime || '-'
          }}</el-descriptions-item>
        </el-descriptions>
      </div>
      <div class="detail-card" v-if="type !== 'view' || form.logisticsList?.[0]?.sendName">
        <div class="title">物流信息</div>
        <el-form ref="formRef" :model="form" label-width="80px" :scroll-to-error="true">
          <el-row :gutter="30" v-for="(item, index) in form.logisticsList" :key="index">
            <el-col :span="8">
              <el-form-item
                label="物流名称"
                :prop="`logisticsList[${index}].sendName`"
                :rules="[{ required: true, message: '请输入物流名称', trigger: 'blur' }]"
              >
                <el-autocomplete
                  v-model="item.sendName"
                  placeholder="请填写物流名称"
                  :disabled="type === 'view'"
                  :fetch-suggestions="querySearch"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item
                label="物流单号"
                :prop="`logisticsList[${index}].sendNo`"
                :rules="[{ required: true, message: '请输入物流单号', trigger: 'blur' }]"
              >
                <Input
                  v-model="item.sendNo"
                  placeholder="请填写物流单号"
                  :disabled="type === 'view'"
                />
              </el-form-item>
            </el-col>
            <el-col :span="8">
              <el-form-item class="no-margin">
                <div class="btn-item" v-if="type !== 'view'">
                  <el-button type="danger" plain @click="delLogistics(index)" size="small"
                    >删除</el-button
                  >
                </div>
                <div class="btn-item" v-if="item.sendStatus >= 1">
                  <EnumTag
                    :mapping="sendStatusDetailOptionsMapping"
                    name="sendStatus"
                    :scope="{ row: item }"
                  />
                </div>
                <template v-if="item.id">
                  <div class="btn-item">
                    <el-button type="primary" size="small" plain @click="handleLogisticsView(item)"
                      >查看物流</el-button
                    >
                  </div>
                </template>
              </el-form-item></el-col
            >
          </el-row>
          <el-form-item v-if="type !== 'view'">
            <el-button @click="addLogistics" type="primary" plain>添加新物流</el-button>
          </el-form-item>
        </el-form>
      </div>
    </template>
    <template #footer>
      <div class="fixed-dialog-footer" style="left: 20%">
        <el-button @click="close">关 闭</el-button>
        <slot :close="close"></slot>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submitForm"
          >提 交</el-button
        >
      </div>
    </template>
  </el-drawer>

  <template v-if="logisticsDetailVisible">
    <logisticsViewDialog
      v-model="logisticsDetailVisible"
      :data="logisticsDetailData"
      type="viewLog"
    />
  </template>
</template>
<script setup>
import { ref } from 'vue'
const drawerKey = ref(Date.now())
import {
  refundStatusOptionsMapping,
  orderSourceOptionsMapping,
  paymentMethodOptionsMapping,
  afterSalesStatusOptionsMapping,
  sendStatusDetailOptionsMapping,
  orderStatusOptionsMapping
} from '@/apis/order/order'
import logisticsViewDialog from '@/views/project/components/logisticsViewDialog.vue'
import { projectSettlementTypeOptionsMapping } from '@/apis/project/order'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { queryLogisticsInfo } from '@/apis/common'
import isEmpty from 'lodash/isEmpty'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])
const loading = ref(false)
const formRef = ref()
let form = ref({
  ...props.data,
  logisticsList:
    props.data?.logisticsList?.length == 0
      ? [{ sendName: '', sendNo: '' }]
      : props.data.logisticsList
})

const restaurants = ref([
  { value: '申通快递', label: '申通快递' },
  { value: '京东快递', label: '京东快递' },
  { value: '圆通速递', label: '圆通速递' },
  { value: '中通快递', label: '中通快递' },
  { value: '韵达速递', label: '韵达速递' },
  { value: '极兔速递', label: '极兔速递' },
  { value: '顺丰速运', label: '顺丰速运' },
  { value: 'EMS', label: 'EMS' }
])
const querySearch = (queryString, cb) => {
  const results = queryString
    ? restaurants.value.filter(createFilter(queryString))
    : restaurants.value
  cb(results)
}
const createFilter = (queryString) => {
  return (restaurant) => {
    return restaurant.value.toLowerCase().indexOf(queryString.toLowerCase()) === 0
  }
}

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const logisticsDetailVisible = ref(false)
const logisticsDetailData = ref()
const handleLogisticsView = (item) => {
  queryLogisticsInfo({
    id: item.id,
    mobile: form.value.mobile
  }).then((response) => {
    if (response.resCode == '200') {
      const data = response.data

      logisticsDetailData.value = isEmpty(data)
        ? {
            list: [],
            subtitle: props.data.odNo
          }
        : {
            ...data,
            subtitle: props.data.odNo
          }
      logisticsDetailVisible.value = true
    }
  })
}
const addLogistics = (index) => {
  if (!form.value.logisticsList) form.value.logisticsList = []
  form.value.logisticsList.push({
    sendName: '',
    sendNo: ''
  })
}
const delLogistics = (index) => {
  form.value.logisticsList.splice(index, 1)
}
const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      emit('onSubmit', form.value)
    }
  })
}
defineExpose({
  setLoading: (v) => (loading.value = v),
  close
})
</script>
<style lang="scss">
.detail-modal .el-dialog {
  background: #f6f7fb;
}
.no-margin .el-form-item__content {
  margin: 0 !important;
}
</style>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.detail-card {
  background: #fff;
  padding: 16px;
  border-radius: 4px;
  &:last-child {
    margin-bottom: 0;
  }
  b {
    color: #e02020;
  }
  .title {
    font-size: 16px;
    color: #333;
    margin-bottom: 10px;
    font-weight: bold;
  }
}
.detail-header {
  display: flex;
  .left {
    width: 120px;
    height: 120px;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #eee;
    margin-right: 24px;
    img {
      width: 100%;
      height: 100%;
    }
  }
  .right {
    font-size: 14px;
    line-height: 16px;
    flex: 1;
    h4 {
      margin: 10px 0;
    }
    .el-col {
      color: #333;
      margin: 10px 0 0;
    }
  }
}
.btn-item {
  margin-right: 20px;
}
</style>
