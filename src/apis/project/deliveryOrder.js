import request from '@/utils/request'

// 线下发货订单-列表查询
export function listDeliveryOrder(data) {
  return request({
    url: '/admin/offlineBusiness/deliveryOrder/queryDeliveryOrderList',
    method: 'post',
    data: data
  })
}

// 线下发货订单对账管理
export function queryAuditPayOrderList(data) {
  return request({
    url: '/admin/offlineBusiness/deliveryOrder/queryAuditPayOrderList',
    method: 'post',
    data: data
  })
}

// 线下发货订单-列表操作-批量物流签收
export function batchLogisticsReceipt(data) {
  return request({
    url: '/admin/offlineBusiness/deliveryOrder/batchLogisticsReceipt',
    method: 'post',
    data: data
  })
}
//  线下发货订单-列表操作-物流签收
export function receiptLogistics(data) {
  return request({
    url: `/admin/offlineBusiness/deliveryOrder/logisticsReceipt`,
    method: 'post',
    data: data
  })
}
// 订单售后-变更商品信息详情
export function queryOldInfo(odId) {
  return request({
    url: `/admin/order/changeOrderGoods/queryOldInfo?odId=${odId}`,
    method: 'get'
  })
}

//订单售后-变更商品信息-保存
export function updateOrderGoods(data) {
  return request({
    url: '/admin/order/update/orderGoods',
    method: 'post',
    data: data
  })
}

//订单售后-变更商品信息-商品编码搜索商品信息
export function queryGoodSpuInfoByGoodsNo(data) {
  return request({
    url: `/admin/goods/queryGoodSpuInfoByGoodsNo?goodsNo=${data.goodsNo}`,
    method: 'get'
  })
}
// 订单售后-商品变更记录
export function queryOrderGoodsRecord(data) {
  return request({
    url: '/admin/order/queryOrderGoodsRecord',
    method: 'post',
    data: data
  })
}

// 批量变更订单商品前校验
export function batchCheckOrderGoods(odIdList) {
  return request({
    url: '/admin/order/batchChangeOrderGoods/checkOrderGoods',
    method: 'post',
    data: { odIdList }
  })
}

// 订单售后-批量变更订单商品-详情查询
export function batchOrderGoodsInfo(odIdList) {
  return request({
    url: '/admin/order/batchChangeOrderGoods/queryOldInfo',
    method: 'post',
    data: { odIdList }
  })
}
// 订单售后-批量变更订单商品-保存
export function batchUpdateOrderGoods(data) {
  return request({
    url: '/admin/order/batchChangeOrderGoods/updateOrderGoods',
    method: 'post',
    data: data
  })
}

// 线下对账订单 统计数量
export function queryOffineOrderPayCount(data) {
  return request({
    url: '/admin/offlineBusiness/deliveryOrder/queryOffineOrderPayCount',
    method: 'post',
    data: data
  })
}
