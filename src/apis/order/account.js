import request from '@/utils/request'

// 订单对账-列表查询
export function queryAuditPayGoodsOrderList(data) {
  return request({
    url: '/admin/order/queryAuditPayGoodsOrderList',
    method: 'post',
    data: data
  })
}

// 订单对账-操作-采购对账
export function purchaseAuditPay(data) {
  return request({
    url: '/admin/order/purchaseAuditPay',
    method: 'post',
    data: data
  })
}

// 订单对账-操作-财务对账
export function finAuditPay(data) {
  return request({
    url: '/admin/order/finAuditPay',
    method: 'post',
    data: data
  })
}

// 订单对账-操作-采购对账导入订单核对供货价
export function batchPurchaseAuditPayCheck(data) {
  return request({
    url: '/admin/order/batchPurchaseAuditPayCheck',
    method: 'post',
    data: data
  })
}

// 订单对账-操作-采购对账导入对账
export function batchPurchaseAuditPay(data) {
  return request({
    url: '/admin/order/batchPurchaseAuditPay',
    method: 'post',
    data: data
  })
}

// 订单对账-操作-财务对账导入订单核对供货价
export function batchFinAuditPayCheck(data) {
  return request({
    url: '/admin/order/batchFinAuditPayCheck',
    method: 'post',
    data: data
  })
}

// 订单对账-操作-财务对账导入对账
export function batchFinAuditPay(data) {
  return request({
    url: '/admin/order/batchFinAuditPay',
    method: 'post',
    data: data
  })
}

//订单对账-操作-确认回款
export function confirmReceiptPayment(data) {
  return request({
    url: '/admin/order/confirmReceiptPayment',
    method: 'post',
    data: data
  })
}

//订单对账状态数量显示
export function queryAuditPayOrderCount() {
  return request({
    url: '/admin/order/queryAuditPayOrderCount',
    method: 'get'
  })
}

//订单对账-总量
export function queryAuditPayOrderStatisticsData(data) {
  return request({
    url: '/admin/order/queryAuditPayOrderStatisticsData',
    method: 'post',
    data: data
  })
}
