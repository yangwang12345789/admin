import request from '@/utils/request'

// 兑换订单 状态数量查询
export function queryWaitOrderCount(data) {
  return request({
    url: '/admin/order/queryUserOrderStatusCount',
    method: 'post',
    data: data
  })
}
// 兑换订单列表查询
export function queryRedeemOrderList(data) {
  return request({
    url: '/admin/order/queryUserOrderList',
    method: 'post',
    data: data
  })
}
// 兑换订单-详情 发货订单列表
export function queryOrderDetailList(data) {
  return request({
    url: '/order/convertOrder/queryOrderDetailList',
    method: 'post',
    data: data
  })
}

// 获取订单查询可导出字段
export function getExchangeOrderCanExportFiled() {
  return request({
    url: '/admin/orderExport/getExchangeOrderCanExportFiled  ',
    method: 'get'
  })
}
