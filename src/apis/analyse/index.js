import request from '@/utils/request'

// 售后订单报表
// 获取售后类型
export function getAfterSaleType() {
  return request({
    url: '/order/query/afterSaleType',
    method: 'get'
  })
}

// 查询售后订单列表
export function listAfterSaleAnalysis(data) {
  return request({
    url: '/order/query/afterSaleAnalysis',
    method: 'post',
    data: data
  })
}

// 供应商售后类型列表
export function listAfterSaleAnalysisBySup(data) {
  return request({
    url: '/order/query/afterSaleAnalysisBySup',
    method: 'post',
    data: data
  })
}

// 售后订单报表明细
export function afterSaleAnalysisDetail(data) {
  return request({
    url: '/order/query/afterSaleAnalysisDetail',
    method: 'post',
    data: data
  })
}

// 售后订单报表明细
export function getAfterSaleCount(data) {
  return request({
    url: '/order/query/afterSaleCount',
    method: 'post',
    data: data
  })
}

// 商品数据报表
// 查询商品数据报表列表
export function listGoodsDataReport(data) {
  return request({
    url: '/dataReport/queryGoodsDataReportList',
    method: 'post',
    data: data
  })
}

// 供应商数据报表
// 查询供应商数据报表列表
export function listSupplierDataReport(data) {
  return request({
    url: '/dataReport/querySupplierDataReportList',
    method: 'post',
    data: data
  })
}

// 客户数据报表
// 查询客户数据报表列表
export function listCustomerDataReport(data) {
  return request({
    url: '/dataReport/queryCustomerDataReportList',
    method: 'post',
    data: data
  })
}

// 运营数据报表
// 查询运营数据报表列表
export function listOperatorDataReport(data) {
  return request({
    url: '/dataReport/queryOperatorDataReportList',
    method: 'post',
    data: data
  })
}

// 商品订单数据报表
// 查询商品订单数据报表-年度报表列表
export function listYearGoodsOrderDataReport(data) {
  return request({
    url: '/dataReport/year/queryGoodsOrderDataReportList',
    method: 'post',
    data: data
  })
}
// 查询商品订单数据报表-月度报表列表
export function listMonthGoodsOrderDataReport(data) {
  return request({
    url: '/dataReport/monthly/queryGoodsOrderDataReportList',
    method: 'post',
    data: data
  })
}

// 项目报表
// 查询项目报表-年度报表列表
export function listYearProjectDataReport(data) {
  return request({
    url: '/dataReport/year/queryProjectDataReportList',
    method: 'post',
    data: data
  })
}
// 查询项目报表-月度报表列表
export function listMonthProjectDataReport(data) {
  return request({
    url: '/dataReport/monthly/queryProjectDataReportList',
    method: 'post',
    data: data
  })
}

// 销售报表
// 查询销售报表列表
export function listSalesDataReport(data) {
  return request({
    url: '/dataReport/queryProjectSalesDataReportList',
    method: 'post',
    data: data
  })
}
// 查询销售部门列表
export function listSalesDept() {
  return request({
    url: '/dataReport/salesDept/query',
    method: 'post',
    data: {}
  })
}

// 商城商品低毛利率汇总
// 查询商城商品低毛利率汇总列表
export function listGrossMarginDataReport(data) {
  return request({
    url: '/dataReport/queryMallGoodsLowGrossMarginReportList',
    method: 'post',
    data: data
  })
}

// 采购业绩报表
// 查询采购业绩报表列表
export function listPurchaseDataReport(data) {
  return request({
    url: '/dataReport/queryPurchaseDataReportList',
    method: 'post',
    data: data
  })
}

// 采购商品数据报表
// 查询采购商品数据报表列表
export function listPurchaseGoodsDataReport(data) {
  return request({
    url: '/dataReport/queryPurchaseGoodsDataReportList',
    method: 'post',
    data: data
  })
}

// 查询定制型礼券商品库存预警报表查询
export function queryCustomBoxGoodsStockWarningReport(data) {
  return request({
    url: '/dataReport/queryCustomBoxGoodsStockWarningReport',
    method: 'post',
    data: data
  })
}
// 不活跃商品统计报表
export function queryInactiveGoodsReport(data) {
  return request({
    url: '/dataReport/queryInactiveGoodsReport',
    method: 'post',
    data: data
  })
}

// 不活跃商品统计报表-组合品
export function queryInactiveGroupGoodsReport(data) {
  return request({
    url: '/dataReport/queryInactiveGroupGoodsReport',
    method: 'post',
    data: data
  })
}

export const mallOptions = [
  { label: '全部', value: '', name: 'all' },
  { label: '通用商城', value: 1, name: '2' },
  { label: '小通卡商城', value: 2, name: '3' },
  { label: '食堂换购商城', value: 3, name: '4' },
  { label: '定制商城', value: 4, name: '5' },
  { label: '申工社积分商城', value: 5, name: '6' },
  { label: '世界甲礼商城', value: 6, name: '7' },
  { label: '太平金运商城', value: 7, name: '8' },
  { label: '其他', value: 8, name: '9' }
]

export const longTermUseReportOptions = [
  { label: '单品', name: '1', api: queryInactiveGoodsReport },
  { label: '组合品', name: '2', api: queryInactiveGroupGoodsReport }
]

export const longTermUseReportOptionsMapping = new Map(
  longTermUseReportOptions.map((item) => [item.name, item])
)
