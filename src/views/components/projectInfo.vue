<template>
  <div class="projectInfo_box app-wrapper">
    <div class="print_table">
      <div class="show_goods_status">
        <span>是否展示项目商品信息</span>
        <el-radio-group v-model="showGoodsStatus">
          <el-radio :value="0">是</el-radio>
          <el-radio :value="1">否</el-radio>
        </el-radio-group>
      </div>
      <h3>项目订单</h3>
      <div class="print_title">
        <p>项目订单类型：{{ printInfo.projectType === 1 ? '项目退单' : '项目订单' }}</p>
        <p>日期：{{ printInfo.createDateStr }}</p>
      </div>
      <table border>
        <tr>
          <td>项目编号</td>
          <td colspan="3">{{ printInfo.projectNo }}</td>
          <td>项目名称</td>
          <td colspan="3">{{ printInfo.projectName }}</td>
        </tr>
        <tr v-show="printInfo.projectType === 1 || printInfo.projectType === 2">
          <td>原项目编号</td>
          <td colspan="7" align="left">{{ printInfo.parentProjectNo }}</td>
        </tr>
        <tr>
          <td>项目销售金额</td>
          <td colspan="3">{{ printInfo.projectSalesMoney }}</td>
          <td>业务员</td>
          <td colspan="3">{{ printInfo.salesName }}</td>
        </tr>
        <tr>
          <td>客户名称</td>
          <td colspan="7" align="left">{{ printInfo.cusName }}</td>
        </tr>
        <tr>
          <td>客户联系人</td>
          <td colspan="3">{{ printInfo.contact }}</td>
          <td>客户手机号</td>
          <td colspan="3">{{ printInfo.cusMobile }}</td>
        </tr>
        <tr>
          <td>客户地址</td>
          <td colspan="7" align="left">{{ printInfo.cusAddress }}</td>
        </tr>
        <tr>
          <td>业务类型</td>
          <td colspan="3">
            <EnumTag
              :mapping="businessTypeOptionsMapping"
              name="businessType"
              :scope="{
                row: printInfo
              }"
              :isSpan="true"
            />
          </td>
          <td>项目场景</td>
          <td colspan="3">
            <EnumTag
              :mapping="projectSceneOptionsMapping"
              name="projectScene"
              :scope="{
                row: printInfo
              }"
              :isSpan="true"
            />
          </td>
        </tr>
        <tr>
          <td>结算类型</td>
          <td colspan="3">
            <EnumTag
              :mapping="settlementTypeOptionsMapping"
              name="settlementType"
              :scope="{
                row: printInfo
              }"
              :isSpan="true"
            />
          </td>
          <td>折扣率</td>
          <td colspan="3">{{ printInfo.discountRate }}%</td>
        </tr>
        <tr>
          <td>平台名称</td>
          <td colspan="7" align="left">{{ printInfo.platformName }}</td>
        </tr>
        <tr>
          <td>项目总成本价</td>
          <td colspan="3">{{ printInfo.projectTotalCostMoney }}</td>
          <td>项目毛利率</td>
          <td colspan="3">{{ printInfo.projectGrossMargin }}</td>
        </tr>
        <tr>
          <td>项目付款方式</td>
          <td colspan="3">
            <EnumTag
              :mapping="projectSettlementTypeOptionsMapping"
              name="paymentType"
              :scope="{
                row: printInfo
              }"
              :isSpan="true"
            />
          </td>
          <td>账期</td>
          <td colspan="3">{{ printInfo.paymentDays }}天</td>
        </tr>
        <tr>
          <td>期望交付时间</td>
          <td colspan="7" align="left">{{ printInfo.expectDueTime }} {{ printInfo.timeFrame }}</td>
        </tr>
        <tr>
          <td>交付地址</td>
          <td colspan="7" align="left">{{ printInfo.dueAddress }}</td>
        </tr>
        <tr>
          <td>项目备注</td>
          <td colspan="7" align="left">{{ printInfo.projectRemark }}</td>
        </tr>
      </table>
      <table v-if="printInfo.businessType == 0 || printInfo.businessType == 1" class="table_border">
        <tr>
          <td>序号</td>
          <td colspan="3">礼券类型</td>
          <td>礼券售价</td>
          <td>礼券面值</td>
          <td>礼券数量</td>
          <td colspan="2">礼券备注</td>
        </tr>
        <tr v-for="(item, index) in printInfo.boxDataList" :key="index">
          <td>{{ index + 1 }}</td>
          <td colspan="3">
            <EnumTag
              :mapping="projectGiftCardBoxTypeOptionsMapping"
              name="boxType"
              :scope="{
                row: item
              }"
              :isSpan="true"
            />
          </td>
          <td>{{ item.boxSalesPrice }}</td>
          <td>{{ item.boxShowPrice }}</td>
          <td>{{ item.boxNum }}</td>
          <td colspan="2">{{ item.boxRemark }}</td>
        </tr>
        <tr v-show="showGoodsStatus === 0 && printInfo?.initGoodsList?.length > 0">
          <td>序号</td>
          <td colspan="2">商品名称</td>
          <td>商品编码</td>
          <td style="width: 80px">商品结算价(转换前)</td>
          <td style="width: 65px">发货类型</td>
          <td>供应商名称</td>
          <td>备注</td>
        </tr>
        <tr
          v-show="showGoodsStatus === 0"
          v-for="(item, index) in printInfo?.initGoodsList"
          :key="item.projectGoodsId"
        >
          <td>{{ index + 1 }}</td>
          <td colspan="2">{{ item.goodsName }}</td>
          <td>{{ item.goodsNo }}</td>
          <td>{{ item[sendTypeOptionsMapping.get(item.sendType)?.spu] }}</td>
          <td>
            <EnumTag
              :mapping="sendTypeOptionsMapping"
              name="sendType"
              :scope="{
                row: item
              }"
              :isSpan="true"
            />
          </td>
          <td>
            <div v-hasPermi="['project:detail:supName']">{{ item.supName }}</div>
          </td>
          <td>{{ item.remark }}</td>
        </tr>
        <tr v-show="showGoodsStatus === 0">
          <td>总售价</td>
          <td colspan="8" align="left">{{ printInfo.projectSalesMoney }}</td>
        </tr>
      </table>
      <table v-if="printInfo.businessType == 4" class="table_border">
        <tr>
          <td>序号</td>
          <td colspan="3">卡券类型</td>
          <td>卡券售价</td>
          <td>卡券面值</td>
          <td>卡券数量</td>
          <td colspan="2">卡券备注</td>
        </tr>
        <tr v-for="(item, index) in printInfo.coffeeCardDTOList" :key="index">
          <td>{{ index + 1 }}</td>
          <td colspan="3">
            <EnumTag
              :mapping="coffeeCardTypeOptionsMapping"
              name="cardType"
              :scope="{
                row: item
              }"
              :isSpan="true"
            />
          </td>
          <td>{{ item.cardSalesPrice }}</td>
          <td>{{ item.cardShowPrice }}</td>
          <td>{{ item.cardNum }}</td>
          <td colspan="2">{{ item.cardRemark }}</td>
        </tr>
      </table>
      <table
        v-if="
          showGoodsStatus === 0 &&
          (printInfo.businessType == 2 ||
            printInfo.businessType == 6 ||
            printInfo.businessType == 7) &&
          printInfo?.initGoodsList?.length > 0
        "
        class="table_border"
      >
        <tr>
          <td>序号</td>
          <td>商品名称</td>
          <td>商品编码</td>
          <td style="width: 60px">发货数量</td>

          <td style="width: 80px">商品结算价(转换前)</td>
          <td style="width: 65px">发货类型</td>
          <td>供应商名称</td>
          <td>备注</td>
        </tr>
        <tr v-for="(item, index) in printInfo.initGoodsList" :key="index">
          <td>{{ index + 1 }}</td>
          <td>{{ item.goodsName }}</td>
          <td>{{ item.goodsNo }}</td>
          <td>{{ item.goodsNum * item.schemeNum }}</td>
          <td>{{ item[sendTypeOptionsMapping.get(item.sendType)?.spu] }}</td>
          <td>
            <EnumTag
              :mapping="sendTypeOptionsMapping"
              name="sendType"
              :scope="{
                row: item
              }"
              :isSpan="true"
            />
          </td>
          <td>
            <div v-hasPermi="['project:detail:supName']">{{ item.supName }}</div>
          </td>
          <td>{{ item.remark }}</td>
        </tr>
        <tr>
          <td>总售价</td>
          <td colspan="3">{{ printInfo.projectSalesMoney }}</td>
          <td>总供货价</td>
          <td colspan="4"></td>
        </tr>
      </table>
      <el-form :model="printInfo" label-width="80px" v-if="type !== 'print'">
        <el-col :span="24" style="margin-top: 30px">
          <el-form-item label="采购附件" prop="operateFileList">
            <UploadList
              v-model="printInfo.operateUrl"
              :disabled="true"
              :limit="1"
              type="picture-card"
              accept=".jpg,.jpeg,.png"
              ref="operateFileListRef"
            />
          </el-form-item>
        </el-col>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, watchEffect } from 'vue'
import {
  businessTypeOptionsMapping,
  projectSceneOptionsMapping,
  settlementTypeOptionsMapping,
  projectSettlementTypeOptionsMapping,
  sendTypeOptionsMapping,
  projectGiftCardBoxTypeOptionsMapping
} from '@/apis/project/order'
import { coffeeCardTypeOptionsMapping } from '@/apis/coffeemini/card'
import { goodsTypeOptionsMapping } from '@/apis/gift/coupon'
const props = defineProps({
  printInfo: {
    type: Object,
    default: {}
  },
  type: {
    type: String,
    default: 'view'
  }
})
const showGoodsStatus = ref(0)

const operateFileListRef = ref()
watchEffect(() => {
  if (props.data?.operateUrl && typeof props.data?.operateUrl === 'string') {
    const _operateFileList = props.printInfo.operateUrl
      ?.split(',')
      ?.map((item) => ({ fileUrl: item, isHover: false }))
    operateFileListRef.value?.setFileList(_operateFileList)
  }
})
</script>

<style lang="scss">
.projectInfo_box {
  .el-form-item__content {
    text-align: left;
  }
}
</style>
<style lang="scss" scoped>
.projectInfo_box {
  .show_goods_status {
    text-align: left;
    margin-bottom: 10px;
    span {
      margin-right: 15px;
    }
  }
  .print_title {
    display: flex;
    justify-content: space-between;
  }
}
</style>
