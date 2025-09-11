import request from '@/utils/request'
import axios from 'axios'
let CancelToken = axios.CancelToken

// 订单退款管理-列表查询
export function queryRefundGoodsOrderList(obj) {
  const { cancleRef, ...data } = obj
  return request({
    cancelToken: new CancelToken(function executor(c) {
      if (cancleRef) {
        cancleRef.value = {
          cancel: c
        }
      }
    }),
    url: '/admin/order/queryRefundGoodsOrderList',
    method: 'post',
    data: data
  })
}
// 申请退款
export function agreeRefund(data) {
  return request({
    url: '/admin/order/agreeRefund',
    method: 'post',
    data: data
  })
}

// 驳回退款
export function refusalRefund(data) {
  return request({
    url: '/admin/order/refuseRefund',
    method: 'post',
    data: data
  })
}

// 订单退款状态数量查询
export function queryOrderRefundStatusCount() {
  return request({
    url: '/admin/order/queryOrderRefundStatusCount',
    method: 'get'
  })
}
