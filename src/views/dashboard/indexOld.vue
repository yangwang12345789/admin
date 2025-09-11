<template>
  <PageWrapLayout>
    <div class="dashboard-editor-container">
      <div class="index_ranking_wrap">
        <div class="index_box_wrap index_ranking">
          <div class="index_box_title">
            <p>项目数据</p>
          </div>
          <div class="row" v-loading="loading">
            <div class="row-item">
              <div class="col col-left" :span="4">项目数量：</div>
              <div class="col col-right num">
                {{ homeProjectData.projectNum || '-' }}
              </div>
            </div>
            <div class="row-item">
              <div class="col col-left" :span="4">项目销售金额(元)：</div>
              <div class="col col-right num">
                {{ homeProjectData.projectPrice || '-' }}
              </div>
            </div>
            <div class="row-item">
              <div class="col col-left" :span="4">项目总成本(元)：</div>
              <div class="col col-right num">
                {{ homeProjectData.projectTotalCostPrice || '-' }}
              </div>
            </div>
            <div class="row-item">
              <div class="col col-left" :span="4">已提领商品成本(元)：</div>
              <div class="col col-right num">
                {{ homeProjectData.totalInPrice || '-' }}
              </div>
            </div>
          </div>
        </div>

        <div class="index_box_wrap index_ranking">
          <div class="index_box_title">
            <p>工作台</p>
          </div>
          <div class="row" v-loading="loading">
            <to-audit-list :tableData="todoList" />
          </div>
        </div>
      </div>
      <div class="index_box_wrap index_customer_wrap">
        <div class="index_box_title">
          <p>项目排行榜</p>
          <!-- <a href="#">查看更多 <i class="el-icon-arrow-right" /></a> -->
        </div>
        <div class="index_box">
          <ul class="index_customer" v-loading="loading" v-if="keyCustomersList.length > 0">
            <li v-for="(item, index) in keyCustomersList" :key="index">
              <h4>{{ item.customerName }}</h4>
              <p>项目数量：{{ item.projectNum }}</p>
              <p>
                项目金额(元)：<b>{{ item.totalProjectPrice }}</b>
              </p>
              <p>负责业务员：{{ item.customerLeader }}</p>
            </li>
          </ul>
          <div v-else>
            <el-empty :image-size="100" description="暂无数据" />
          </div>
        </div>
      </div>
      <div class="index_ranking_wrap">
        <div class="index_box_wrap index_ranking">
          <div class="index_box_title">
            <p>近三个月商品排行榜</p>
            <!-- <a href="#">查看更多 <i class="el-icon-arrow-right"></i></a> -->
          </div>
          <el-table
            v-loading="loading"
            :data="lastThreeMonthGoodsList"
            style="width: 100%; padding: 10px 20px 20px 10px"
          >
            <el-table-column type="index" align="center" width="80" label="排名" />
            <el-table-column prop="goodsNo" label="商品编码" align="center" />
            <el-table-column
              prop="goodsName"
              label="商品名称"
              align="center"
              :show-overflow-tooltip="true"
            />
            <el-table-column prop="salesVolume" label="提领量" align="center" />
          </el-table>
        </div>
        <div class="index_box_wrap index_ranking">
          <div class="index_box_title">
            <p>总商品排行榜</p>
          </div>
          <el-table
            v-loading="loading"
            :data="goodsRankList"
            style="width: 100%; padding: 10px 20px 20px 10px"
          >
            <el-table-column type="index" align="center" width="80" label="排名" />
            <el-table-column prop="goodsNo" label="商品编码" align="center" />
            <el-table-column
              prop="goodsName"
              label="商品名称"
              align="center"
              :show-overflow-tooltip="true"
            />
            <el-table-column prop="salesVolume" label="提领量" align="center" />
          </el-table>
        </div>
      </div>
    </div>
  </PageWrapLayout>
</template>

<script>
import { CountTo } from 'vue3-count-to'
import ToAuditList from './ToAuditList.vue'
import { homeData } from '@/apis/login'

export default {
  name: 'DashboardAdmin',
  components: {
    CountTo,
    ToAuditList
  },
  data() {
    return {
      loading: false,
      homeProjectData: {},
      keyCustomersList: [],
      withdrawData: {},
      supplierRankList: [],
      lastThreeMonthGoodsList: [],
      goodsRankList: [],
      todoList: []
    }
  },
  created() {
    // this.getData();
  },
  activated() {
    // this.getData();
  },
  methods: {
    /** 查询首页数据 */
    getData() {
      this.loading = true
      homeData()
        .then((response) => {
          this.loading = false
          this.homeProjectData = response.data.homeProjectData
          this.keyCustomersList = response.data.keyCustomersVOList
          this.withdrawData = response.data.withdrawData
          this.supplierRankList = response.data.supplierRankVOList
          this.lastThreeMonthGoodsList = response.data.lastThreeMonthGoodsList
          this.goodsRankList = response.data.goodsRankVOList
          this.todoList = response.data.todoList
        })
        .catch((err) => {
          this.loading = false
        })
    }
  }
}
</script>

<style lang="scss">
.index_ranking_wrap {
  .el-table .el-table__header-wrapper th {
    background: none;
    font-size: 14px;
    color: #333333;
  }
  .el-table th.is-leaf,
  .el-table td {
    border-bottom: 0;
  }
}

.loading-box {
  text-align: center;
  .el-icon-loading {
    font-size: 30px;
    margin: 100px auto;
    display: inline-block;
    color: gray;
  }
}
</style>
<style lang="scss" scoped>
.dashboard-editor-container {
  padding: 5px;
  background-color: #f6f7fb;
  position: relative;
  .index_box_wrap {
    width: 100%;
    background: #ffffff;
    box-shadow: 0px 2px 18px 0px rgba(181, 137, 240, 0.08);
    border-radius: 4px;
    margin-bottom: 24px;
    .row {
      padding: 24px;
      max-height: 320px;
      overflow-y: auto;
    }
    .row-item {
      display: flex;
      align-items: first baseline;
      margin-bottom: 46px;
      &:last-child {
        margin-bottom: 0;
      }
      .col {
        font-size: 16px;
      }
      .col-left {
        max-width: 160px;
      }
      .col-right {
        flex: 1;
        font-size: 22px;
      }
      .num {
        color: #e02020;
        font-weight: bold;
      }
      .link {
        color: rgb(77, 136, 254);
      }
    }
    .index_box_title {
      height: 65px;
      line-height: 65px;
      padding: 0 28px;
      display: flex;
      justify-content: space-between;
      border-bottom: 1px solid #dadada;
      p {
        font-size: 18px;
        color: #333333;
        margin: 0;
        &::before {
          display: inline-block;
          content: '';
          width: 6px;
          height: 18px;
          background: #4d88fe;
          margin-right: 16px;
          vertical-align: text-bottom;
        }
      }
      a {
        display: inline-block;
        font-size: 14px;
        color: #4d88fe;
      }
    }
    .index_box {
      padding: 25px 15px;
    }
  }
  .index_project_wrap {
    .index_project_top {
      display: flex;
      li {
        width: 33%;
        background: url('../../../assets/images/index_bg01.png') no-repeat 100% / cover;
        margin: 0 10px;
        color: #fff;
        padding: 40px 45px;
        border-radius: 5px;
        .card-panel-num {
          font-size: 36px;
          font-weight: 600;
          line-height: 36px;
        }
        p {
          font-size: 18px;
          font-weight: 600;
          line-height: 18px;
          margin-top: 20px;
        }
        &:nth-child(2) {
          background: url('../../../assets/images/index_bg02.png') no-repeat 100% / cover;
        }
        &:nth-child(3) {
          background: url('../../../assets/images/index_bg03.png') no-repeat 100% / cover;
        }
      }
    }
    .index_project_bottom {
      margin-top: 20px;
      display: flex;
      // flex: 1;
      li {
        position: relative;
        width: 50%;
        margin: 0 10px;
        text-align: center;
        background: #f1f5ff;
        border-radius: 4px;
        border: 2px solid#425CD2;
        padding: 30px 0;
        color: #425cd2;
        &::before {
          display: inline-block;
          content: '';
          position: absolute;
          left: 6px;
          top: 6px;
          width: 0;
          height: 0;
          border-top: 16px solid #425cd2;
          border-right: 16px solid transparent;
        }
        .card-panel-num {
          font-size: 38px;
          font-weight: bold;
          line-height: 40px;
          margin: 15px 0;
        }
        p {
          font-size: 16px;
          font-weight: 500;
          line-height: 18px;
          margin-bottom: 20px;
        }
        &:nth-child(2) {
          border: 2px solid#3790E1;
          background: #e6f7ff;
          color: #3790e1;
          &::before {
            border-top: 16px solid #3790e1;
          }
        }
        &:nth-child(3) {
          border: 2px solid#D83E41;
          background: #fff2ef;
          color: #d83e41;
          &::before {
            border-top: 16px solid#D83E41;
          }
        }
        &:nth-child(4) {
          border: 2px solid#E1663D;
          background: #fff2e9;
          color: #e1663d;
          &::before {
            border-top: 16px solid#E1663D;
          }
        }
      }
    }
  }
  .index_customer_wrap {
    .index_customer {
      display: flex;
      li {
        width: 33%;
        background: linear-gradient(136deg, #fff8e6 0%, #fffdf6 100%);
        margin: 0 10px;
        color: #333333;
        padding: 25px 32px;
        border-radius: 16px;
        border: 1px solid #e5e2d9;
        position: relative;
        &::before {
          display: inline-block;
          content: '';
          position: absolute;
          right: 20px;
          top: 0;
          width: 60px;
          height: 72px;
          background: url('../../../assets/images/index_one.png') no-repeat 100% / cover;
        }
        h4 {
          font-size: 18px;
          font-weight: 500;
          line-height: 18px;
          margin-bottom: 30px;
        }
        p {
          font-size: 14px;
          line-height: 22px;
          margin-top: 10px;
          b {
            display: inline-block;
            color: #e02020;
            font-size: 22px;
          }
        }
        &:nth-child(2) {
          background: linear-gradient(133deg, #f6f6ff 0%, #fafbff 100%);
          &::before {
            background: url('../../../assets/images/index_two.png') no-repeat 100% / cover;
          }
        }
        &:nth-child(3) {
          background: linear-gradient(136deg, #fef3ef 0%, #fffcf7 100%);
          &::before {
            background: url('../../../assets/images/index_three.png') no-repeat 100% / cover;
          }
        }
      }
    }
  }
  .index_data {
    display: flex;
    ul {
      width: 40%;
      display: flex;
      flex-wrap: wrap;
      &::after {
        display: inline-block;
        content: '';
        width: 1px;
        height: 145px;
        background: #dadada;
        margin-top: -70px;
      }
      li {
        width: 42%;
        margin: 20px 0;
        margin-left: 30px;
        p {
          font-size: 16px;
          color: #999999;
          line-height: 16px;
          margin-bottom: 20px;
        }
        .card-panel-num {
          font-size: 34px;
          font-weight: bold;
          line-height: 34px;
          color: #333333;
        }
      }
      &:last-child {
        width: 20%;
        li {
          width: 100%;
        }
        &::after {
          display: none;
        }
      }
    }
  }
  .index_ranking_wrap {
    display: flex;
    .index_ranking {
      width: 49.3%;
      &:first-child {
        margin-right: 20px;
      }
    }
  }
}
</style>
