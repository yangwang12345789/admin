import request from '@/utils/request'
import axios from 'axios'
let CancelToken = axios.CancelToken

// 订单物流-列表查询
export function queryLogisticsGoodsOrderList(obj) {
  const { cancleRef, ...data } = obj
  return request({
    cancelToken: new CancelToken(function executor(c) {
      if (cancleRef) {
        cancleRef.value = {
          cancel: c
        }
      }
    }),
    url: '/admin/order/queryLogisticsGoodsOrderList',
    method: 'post',
    data: data
  })
}
// 查询订单查询列表物流查看--未完成
export function listSendInfo(odId) {
  return request({
    url: '/order/query/sendInfo',
    method: 'post',
    data: { odId }
  })
}
// 订单发货-操作-修改物流
export function updateOrderSend(data) {
  return request({
    url: `/admin/order/updateOrderSend`,
    method: 'post',
    data: data
  })
}

//  物流签收
export function receiptLogistics(data) {
  return request({
    url: `/admin/order/logisticsReceipt`,
    method: 'post',
    data: data
  })
}

//  批量物流签收
export function batchLogisticsReceipt(data) {
  return request({
    url: `/admin/order/batchLogisticsReceipt`,
    method: 'post',
    data: data
  })
}

//  订单物流状态数量查询
export function queryOrderLogisticsStatusCount() {
  return request({
    url: `/admin/order/queryOrderLogisticsStatusCount`,
    method: 'get'
  })
}

export function batchQueryLogistics(data) {
  return request({
    url: `/admin/order/batchQueryLogistics`,
    method: 'post',
    data: data
  })
}
