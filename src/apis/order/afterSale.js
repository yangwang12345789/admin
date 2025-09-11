import request from '@/utils/request'

// 订单售后-列表查询
export function queryAfterSalesGoodsOrderList(data) {
  return request({
    url: '/admin/order/queryAfterSalesGoodsOrderList',
    method: 'post',
    data: data
  })
}

// 订单售后-获取售后类型
export function queryAfterSalesDetailList() {
  return request({
    url: `/admin/order/queryAfterSalesDetailList`,
    method: 'get'
  })
}

// 订单备注记录查询
export function queryAfterSalesInfo(odId) {
  return request({
    url: `/admin/order/queryAfterSalesInfo?odId=${odId}`,
    method: 'get'
  })
}

// 订单售后-售后记录新增
export function saveAfterSalesDetail(data) {
  return request({
    url: '/admin/order/saveAfterSalesDetail',
    method: 'post',
    data
  })
}

// 修改地址
export function updateAddress(data) {
  return request({
    url: '/admin/order/updateConsigneeInfo',
    method: 'post',
    data: data
  })
}

// 订单售后-发起退款
export function applyRefund(data) {
  return request({
    url: '/admin/order/applyRefund',
    method: 'post',
    data: data
  })
}
// 延时发货短信接口
export function delaySms(data) {
  return request({
    url: '/admin/order/delayedDeliverySMS',
    method: 'post',
    data: data
  })
}

// 订单售后状态数量查询
export function queryOrderServeStatusCount() {
  return request({
    url: '/admin/order/queryOrderServeStatusCount',
    method: 'get'
  })
}
