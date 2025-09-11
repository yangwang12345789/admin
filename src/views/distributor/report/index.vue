<template>
  <div class="page">
    <div class="title">
      <h3 class="flex flex-center">
        <span>数据统计</span>
        <el-button type="primary" size="small" @click="refresh" class="refresh-btn"
          >刷新页面</el-button
        >
      </h3>
      <el-select v-model="value" placeholder="Select" style="width: 240px" suffix-icon="Calendar">
        <el-option
          v-for="item in options"
          :key="item.value"
          :label="item.label"
          :value="item.value"
        />
      </el-select>
    </div>
    <div class="flex row">
      <div class="flex-1">
        <div class="item">
          <div class="sub-title">
            <div class="total">总销售额</div>
            <el-icon class="icon"><TrendCharts /></el-icon>
          </div>
          <div class="num">￥ {{ totalData.currentSalesPrice }}</div>
          <!-- <div class="content">
            <el-icon v-if="totalData.salesPriceWoW > 0" class="green"><Top /></el-icon>
            <el-icon v-else-if="totalData.salesPriceWoW < 0" class="red"><Bottom /></el-icon>
            <span
              v-if="
                totalData.salesPriceWoW === 0 &&
                (totalData.previousSalesPrice === 0 || totalData.previousSalesPrice === null)
              "
              >-</span
            >
            <span
              v-else
              :class="
                totalData.salesPriceWoW > 0 ? 'green' : totalData.salesPriceWoW === 0 ? '' : 'red'
              "
              >{{ totalData.salesPriceWoW }}%</span
            >
            <span>环比上周</span>
          </div> -->
        </div>
      </div>
      <div class="flex-1">
        <div class="item">
          <div class="sub-title">
            <div class="total">总订单量</div>
            <el-icon class="icon"><ShoppingCart /></el-icon>
          </div>
          <div class="num">{{ totalData.currentTotalOrderCount }}</div>
          <!-- <div class="content">
            <el-icon v-if="totalData.orderCountWoW > 0" class="green"><Top /></el-icon>
            <el-icon v-else-if="totalData.orderCountWoW < 0" class="red"><Bottom /></el-icon>
            <span
              v-if="
                totalData.orderCountWoW === 0 &&
                (totalData.previousTotalOrderCount === 0 ||
                  totalData.previousTotalOrderCount === null)
              "
              >-</span
            >
            <span
              v-else
              :class="
                totalData.orderCountWoW > 0 ? 'green' : totalData.orderCountWoW === 0 ? '' : 'red'
              "
              >{{ totalData.orderCountWoW }}%</span
            >
            <span>环比上周</span>
          </div> -->
        </div>
      </div>
      <div class="flex-1">
        <div class="item">
          <div class="sub-title">
            <div class="total">总收入</div>
            <el-icon class="icon"><ShoppingCart /></el-icon>
          </div>
          <div class="num">{{ totalData.currentTotalIncome || 0 }}</div>
        </div>
      </div>
      <div class="flex-1">
        <div class="item">
          <div class="sub-title">
            <div class="total">浏览量</div>
            <el-icon class="icon"><View /></el-icon>
          </div>
          <div class="num">{{ totalData2.currentTotalUserCount }}</div>
          <!-- <div class="content">
            <el-icon v-if="totalData2.totalUserCountWow > 0" class="green"><Top /></el-icon>
            <el-icon v-else-if="totalData2.totalUserCountWow < 0" class="red"><Bottom /></el-icon>
            <span
              v-if="
                totalData2.totalUserCountWow === 0 &&
                (totalData2.previousTotalNum === 0 || totalData2.previousTotalNum === null)
              "
              >-</span
            >
            <span
              v-else
              :class="
                totalData2.totalUserCountWow > 0
                  ? 'green'
                  : totalData2.totalUserCountWow === 0
                    ? ''
                    : 'red'
              "
              >{{ totalData2.totalUserCountWow }}%</span
            >
            <span>环比上周</span>
          </div> -->
        </div>
      </div>
      <div class="flex-1">
        <div class="item">
          <div class="sub-title">
            <div class="total">新增用户数</div>
            <el-icon class="icon"><UserFilled /></el-icon>
          </div>
          <div class="num">{{ totalData2.currentNewUserCount }}</div>
          <!-- <div class="content">
            <el-icon v-if="totalData2.newUserCountWow > 0" class="green"><Top /></el-icon>
            <el-icon v-else-if="totalData2.newUserCountWow < 0" class="red"><Bottom /></el-icon>
            <span
              v-if="
                totalData2.newUserCountWow === 0 &&
                (totalData2.previousNewNum === 0 || totalData2.previousNewNum === null)
              "
              >-</span
            >
            <span
              v-else
              :class="
                totalData2.newUserCountWow > 0
                  ? 'green'
                  : totalData2.newUserCountWow === 0
                    ? ''
                    : 'red'
              "
              >{{ totalData2.newUserCountWow }}%</span
            >
            <span>环比上周</span>
          </div> -->
        </div>
      </div>
    </div>

    <el-row :gutter="40" class="row">
      <el-col :span="12">
        <div class="echarts">
          <div class="third-title">商品销售趋势</div>
          <div ref="chartContainer" class="chartContainer"></div>
        </div>
      </el-col>
      <el-col :span="12">
        <div class="echarts">
          <div class="third-title">用户活跃度分析</div>
          <div ref="userChartContainer" class="chartContainer"></div>
        </div>
      </el-col>
    </el-row>

    <el-row :gutter="40" class="row" v-if="hasAuth">
      <el-col :span="24">
        <div class="table">
          <div class="third-title">分销商业绩排名</div>
          <el-table :data="tableData" border style="width: 100%">
            <el-table-column prop="salesRank" label="排名" align="center" />
            <el-table-column prop="distributorName" label="分销商" align="center" />
            <el-table-column prop="totalSalesPrice" label="销售额" align="center" />
            <el-table-column prop="totalSalesNum" label="销量" align="center" />
          </el-table>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, onBeforeMount, nextTick, computed } from 'vue'
import * as echarts from 'echarts'
import { getWeekDates } from '@/utils'
import {
  queryGoodsSalesInfo,
  queryUserCountInfo,
  queryDistributorRank
} from '@/apis/distributor/report'
import { cloneDeep } from 'lodash'
import { ElMessage } from 'element-plus'
import useAuthStore from '@/stores/useAuthStore'
const userStore = useAuthStore()

defineOptions({
  name: 'DistributorReport'
})
const hasAuth = computed(() => userStore.user?.distributorDataPermission === 0)
const value = ref(1)
const options = [{ label: '最近七天', value: 1 }]

const chartContainer = ref(null)
const myChart = ref(null)

const userChartContainer = ref(null)
const userChart = ref(null)

const setUserChartOption = (data) => {
  const xAxis = data.map((item) => item.dateStr)
  const seriesA = data.map((item) => item.newUserCount)
  const seriesB = data.map((item) => item.totalUserCount)
  const _userChart = echarts.init(userChartContainer.value)

  _userChart.setOption({
    tooltip: { trigger: 'axis' },
    xAxis: {
      type: 'category',
      data: xAxis,
      axisLabel: { interval: 0, rotate: 45, align: 'right' }
    },
    yAxis: { type: 'value', name: '浏览量/用户量' },
    series: [
      { name: '浏览量', data: seriesB, type: 'bar' },
      { name: '用户量', data: seriesA, type: 'bar' }
    ]
  })
  userChart.value = _userChart
}

const setChartOption = (data) => {
  const xAxis = data.map((item) => item.dateStr)
  const series = data.map((item) => item.salesPrice)
  const _myChart = echarts.init(chartContainer.value)
  _myChart.setOption({
    tooltip: {
      trigger: 'axis'
    },
    xAxis: {
      type: 'category',
      data: xAxis,
      axisLabel: { interval: 0, rotate: 45, align: 'right' }
    },
    yAxis: {
      type: 'value',
      name: '销售额'
    },
    series: [
      {
        name: '销售额',
        type: 'line',
        data: series,
        smooth: true, // 平滑曲线
        itemStyle: {
          color: '#409EFF'
        }
      }
    ]
  })
  _myChart.value = myChart
}

const totalData = ref({})
const totalData2 = ref({})
const queryGoodsSalesInfoData = () => {
  queryGoodsSalesInfo().then((res) => {
    if (res.resCode === '200') {
      totalData.value = res.data

      const _chartDataList = res.data.chartDataList || []
      setChartOption(_chartDataList)
    }
  })
}

const queryUserCountInfoData = () => {
  queryUserCountInfo().then((res) => {
    if (res.resCode === '200') {
      totalData2.value = res.data
      const _chartDataList = res.data.chartDataList || []

      setUserChartOption(_chartDataList)
    }
  })
}
const tableData = ref([])
const queryDistributorRankData = () => {
  queryDistributorRank().then((res) => {
    if (res.resCode === '200') {
      tableData.value = res.data
    }
  })
}

const init = () => {
  return Promise.all([
    queryGoodsSalesInfoData(),
    queryUserCountInfoData(),
    queryDistributorRankData()
  ])
}

onMounted(() => {
  init()
  window.addEventListener('resize', () => {
    myChart.value?.resize()
    userChart.value?.resize()
  })
})

onBeforeUnmount(() => {
  if (myChart.value) myChart.value.dispose()

  if (userChart.value) userChart.value.dispose()
})

const refresh = () => {
  init().then(() => {
    ElMessage.success('刷新成功')
  })
}
</script>

<style scoped lang="scss">
.page {
  padding: 24px;
  background-color: #f6f7fb;
  height: 100%;
  box-sizing: border-box;
}
.refresh-btn {
  margin-left: 40px;
}
.title {
  display: flex;
  justify-content: space-between;
  background-color: #fff;
  align-items: center;
  padding: 0 16px;
}
.row {
  margin: 24px 0;
  .flex-1 {
    margin-right: 20px;
    &:last-child {
      margin-right: 0;
    }
  }
  .sub-title {
    display: flex;
    justify-content: space-between;
    background-color: #fff;
    align-items: center;
  }
  .third-title {
    font-size: 18px;
    font-weight: 500;
  }
  .item {
    background-color: #fff;
    border-radius: 10px;
    border: solid 1px #f1f1f1;
    height: 120px;
    box-sizing: border-box;
    padding: 16px 24px;
    .total {
      font-size: 16px;
      color: #111827;
    }
    .num {
      font-size: 24px;
      margin-top: 30px;
      font-weight: bold;
      font-family: Arial, Helvetica, sans-serif;
    }
  }
  .icon {
    color: #3b82f6;
    font-size: 20px;
  }

  .content {
    display: flex;
    align-items: center;
    height: auto;
    span {
      font-size: 14px;
      margin-right: 10px;
      color: #7e8490;
    }
    .green {
      color: #3dcc72;
    }
    .red {
      color: #ef4444;
    }
  }
  .echarts {
    background-color: #fff;
    border-radius: 10px;
    border: solid 1px #f1f1f1;
    box-sizing: border-box;
    padding: 16px 24px;
    width: 100%;
    .chartContainer {
      height: 350px;
      min-width: 300px; // 增加这一行
      position: relative;
      z-index: 1;
    }
  }

  .table {
    background-color: #fff;
    border-radius: 10px;
    border: solid 1px #f1f1f1;
    box-sizing: border-box;
    padding: 16px 24px;
    .third-title {
      margin-bottom: 24px;
    }
    .content {
      justify-content: center;
    }
  }
  .pagination-container {
    padding: 0;
  }
}
</style>
