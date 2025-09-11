<template>
  <div class="app-container">
    <div class="back_icon" @click="goBack"><i class="el-icon-arrow-left"></i>返回</div>
    <div class="form_info_wrap">
      <div class="form_title">项目统计数据</div>
      <div class="data_box">
        <div class="descriptions_box">
          <el-col :span="24">
            <div class="descriptions_item">
              <span>项目名称：</span>
              <p>{{ projectStatisticalData.projectName }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>项目编号：</span>
              <p>{{ projectStatisticalData.projectNo }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>项目总申报金额：</span>
              <p>{{ projectStatisticalData.projectMoney }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>项目毛利率：</span>
              <p>{{ projectStatisticalData.projectGrossMargin }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>项目总成本价：</span>
              <p>{{ projectStatisticalData.projectTotalCost }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>项目商品成本价：</span>
              <p>{{ projectStatisticalData.projectCostPrice }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>项目其他成本价：</span>
              <p>{{ projectStatisticalData.projectOtherCost }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>客户应收款：</span>
              <p>{{ projectStatisticalData.receivableMoney }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>客户已收款：</span>
              <p>{{ projectStatisticalData.receivedMoney }}</p>
            </div>
          </el-col>
          <el-col :span="8">
            <div class="descriptions_item">
              <span>客户待收款：</span>
              <p>{{ projectStatisticalData.waitCollectMoney }}</p>
            </div>
          </el-col>
        </div>
        <el-col :span="24" style="margin-top: 40px">
          <div class="form_title">供应商数据</div>
          <el-table
            :data="projectStatisticalData.supplierDataList"
            border
            style="margin-left: 22px"
          >
            <el-table-column type="index" align="center" width="50" />
            <el-table-column prop="supName" label="供应商名称" align="center">
              <template #default="scope">
                <div v-hasPermi="['project:detail:supName']">
                  {{ scope.row.supName }}
                </div>
              </template>
            </el-table-column>
            <el-table-column prop="totalSettlementPrice" label="总结算价" align="center" />
            <el-table-column prop="alreadyPaySettlementPrice" label="已对账结算价" align="center" />
            <el-table-column prop="waitPaySettlementPrice" label="未对账结算价" align="center" />
          </el-table>
          <p class="supplier_total_data">
            <span>合计：</span>
            <em>总结算价：{{ projectStatisticalData.totalSupGroupPrice }}</em>
            <em>已对账结算价 ：{{ projectStatisticalData.totalSupAlreadyPrice }}</em>
            <em>未对账结算价：{{ projectStatisticalData.totalSupWaitSupPrice }}</em>
          </p>
        </el-col>
        <el-col
          :span="24"
          style="margin-top: 40px"
          v-show="projectStatisticalData.giftCardDataList.length"
        >
          <div class="form_title">礼券数据</div>
          <el-table
            :data="projectStatisticalData.giftCardDataList"
            border
            style="margin-left: 22px"
          >
            <el-table-column type="index" align="center" width="50" />
            <el-table-column prop="boxShowName" label="礼券名称" align="center" />
            <el-table-column prop="boxPrice" label="礼券面值" align="center" />
            <el-table-column prop="boxTotalNum" label="礼券总数量" align="center" />
            <el-table-column prop="boxUsedNum" label="已使用数量" align="center" />
            <el-table-column prop="boxUseAbleNum" label="有余额数量" align="center" />
          </el-table>
        </el-col>
        <el-col
          :span="24"
          style="margin-top: 40px"
          v-show="projectStatisticalData.refundProjectDataList.length"
        >
          <div class="form_title">退单项目数据</div>
          <el-table
            :data="projectStatisticalData.refundProjectDataList"
            border
            style="margin-left: 22px"
          >
            <el-table-column type="index" align="center" width="50" />
            <el-table-column prop="projectName" label="项目名称" align="center" />
            <el-table-column prop="projectNo" label="项目编号" align="center" />
            <el-table-column prop="projectMoney" label="退单总金额" align="center" />
            <el-table-column prop="projectTotalCost" label="退单总成本" align="center" />
          </el-table>
        </el-col>
      </div>
    </div>
  </div>
</template>

<script setup>
import { getProjectStatisticalData } from '@/apis/project/order'
import { onActivated, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'ProjectStatistical'
})
const route = useRoute()
const router = useRouter()
const projectStatisticalData = ref({
  supplierDataList: [],
  giftCardDataList: [],
  refundProjectDataList: []
})

const goBack = () => {
  router.push({ path: '/project/order' })
}
/** 查询项目统计数据 */
const getInit = () => {
  const projectId = route.query.projectId
  getProjectStatisticalData(projectId).then((response) => {
    projectStatisticalData.value = response.data
  })
}

onActivated(() => {
  getInit
})
</script>
<style lang="scss" scoped>
.data_box {
  overflow: hidden;
  .descriptions_box {
    overflow: hidden;
    width: 97%;
    margin: 0 auto;
    border: 1px solid #ebeef5;
    .descriptions_item {
      display: flex;
      align-items: center;
      border: 1px solid #ebeef5;
      span {
        display: inline-block;
        width: 180px;
        padding: 12px 10px;
        color: #909399;
        background: #fafafa;
      }
      p {
        padding: 12px 10px;
      }
    }
  }
  .supplier_total_data {
    margin: 20px 0 0 22px;
    text-align: right;
    span {
      margin-right: 30px;
    }
    em {
      display: inline-block;
      font-style: normal;
      width: 26%;
    }
  }
}
</style>
