import request from '@/utils/request'

// 物流费用-列表查询
export function queryLogisticsList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/logisticsFees/queryLogisticsList',
    method: 'post',
    data: data
  })
}

// 物流费用-批量导入
export function importLogistics(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/logisticsFees/importLogistics',
    method: 'post',
    data: data
  })
}

// 物流费用管理-批量导入核对
export function importLogisticsCheck(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/logisticsFees/importLogisticsCheck',
    method: 'post',
    data: data
  })
}

// 销售订单-列表查询
export function queryJkyOrderList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/queryJkyOrderList',
    method: 'post',
    data: data
  })
}

// 物流费用-批量导入
export function importJkyOrder(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/importJkyOrder',
    method: 'post',
    data: data
  })
}

// 销售订单-批量导入核对
export function importJkyOrderCheck(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/importJkyOrderCheck',
    method: 'post',
    data: data
  })
}

// 销售订单物流费-列表查询
export function queryJkyOrderLogisticsFeesList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/queryJkyOrderLogisticsFeesList',
    method: 'post',
    data: data
  })
}

//物流费统计报表-客户统计报表
export function queryClientNameLogisticsFeesList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/statisticalForm/queryClientNameLogisticsFeesList',
    method: 'post',
    data: data
  })
}

// 物流费统计报表-渠道统计报表
export function queryChannelLogisticsFeesList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/statisticalForm/queryChannelLogisticsFeesList',
    method: 'post',
    data: data
  })
}

//物流费统计报表-业务员统计报表
export function querySalesNameLogisticsFeesList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/statisticalForm/querySalesNameLogisticsFeesList',
    method: 'post',
    data: data
  })
}
// 物流费统计报表-总费用
export function queryTotalLogisticsFees(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/statisticalForm/queryTotalLogisticsFees',
    method: 'post',
    data: data
  })
}

// 企迈订单管理-列表查询
export function queryQiMaiOrderList(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/qmOrder/queryQiMaiOrderList',
    method: 'post',
    data: data
  })
}
// 企迈订单管理-商品销售信息导入校验
export function importQiMaiGoodsOrderCheck(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiGoodsOrderCheck',
    method: 'post',
    data: data
  })
}

// 企迈订单管理-商品销售信息导入
export function importQiMaiGoodsOrder(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiGoodsOrder',
    method: 'post',
    data: data
  })
}

//企迈订单管理-收入明细导入
export function importQiMaiIncomeDetail(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiIncomeDetail',
    method: 'post',
    data: data
  })
}

// 企迈订单管理-收入明细导入校验
export function importQiMaiIncomeDetailCheck(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/qmOrder/importQiMaiIncomeDetailCheck',
    method: 'post',
    data: data
  })
}

// 物流费用管理-新增
export function saveLogistics(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/logisticsFees/saveLogistics',
    method: 'post',
    data: data
  })
}

// 物流费用管理-修改
export function updateLogistics(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/logisticsFees/updateLogistics',
    method: 'post',
    data: data
  })
}

// 物流费用管理-删除
export function deleteLogistics(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/logisticsFees/deleteLogistics',
    method: 'post',
    data: data
  })
}

// 物流费用管理-详情查询
export function queryLogisticsInfo(logisticsId) {
  return request({
    url: `/admin/jkyLogisticsReconciliation/logisticsFees/queryLogisticsInfo?logisticsId=${logisticsId}`,
    method: 'get'
  })
}
// 物流费用管理-详情查询
export function queryJkyOrderInfo(jkyOrderId) {
  return request({
    url: `/admin/jkyLogisticsReconciliation/jkyOrder/queryJkyOrderInfo?jkyOrderId=${jkyOrderId}`,
    method: 'get'
  })
}

// 销售订单-新增
export function saveJkyOrder(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/saveJkyOrder',
    method: 'post',
    data: data
  })
}

// 销售订单-修改
export function updateJkyOrder(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/updateJkyOrder',
    method: 'post',
    data: data
  })
}

// 销售订单-删除
export function deleteJkyOrder(data) {
  return request({
    url: '/admin/jkyLogisticsReconciliation/jkyOrder/deleteJkyOrder',
    method: 'post',
    data: data
  })
}
export const saleCostRecordOptions = [
  { label: '业务员', value: 1, name: 'salesName', api: querySalesNameLogisticsFeesList },
  { label: '渠道', value: 2, name: 'channel', api: queryChannelLogisticsFeesList },
  { label: '客户', value: 3, name: 'clientName', api: queryClientNameLogisticsFeesList }
]

export const saleCostRecordOptionsMapping = new Map(
  saleCostRecordOptions.map((item) => [item.name, item])
)

export const saleCostOptions = [
  { label: '销售物流已匹配', value: 1, name: 'alreadyMatch' },
  { label: '销售单未匹配物流', value: 2, name: 'unMatchLogistics' },
  { label: '物流未匹配销售单', value: 3, name: 'unMatchSale' }
]
