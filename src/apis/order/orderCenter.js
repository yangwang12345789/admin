import request from '@/utils/request'
import axios from 'axios'
let CancelToken = axios.CancelToken

// 待发货订单-列表查询
export function queryWaitSendGoodsOrderList(obj) {
  const { cancleRef, ...data } = obj
  return request({
    cancelToken: new CancelToken(function executor(c) {
      if (cancleRef) {
        cancleRef.value = {
          cancel: c
        }
      }
    }),
    url: '/admin/order/queryWaitSendGoodsOrderList',
    method: 'post',
    data: data
  })
}

// 待发货订单-操作-发货-发货前校验
export function orderSendCheck(data) {
  return request({
    url: `/admin/order/orderSendCheck`,
    method: 'post',
    data: data
  })
}

// 待发货订单-操作-批量发货前校验
export function orderSend(data) {
  return request({
    url: `/admin/order/orderSend`,
    method: 'post',
    data: data
  })
}

// 待待发货订单-操作-批量发货前校验
export function batchOrderSendCheck(data) {
  return request({
    url: `/admin/order/batchOrderSendCheck`,
    method: 'post',
    data: data
  })
}

// 待发货订单-操作-批量发货
export function batchOrderSend(data) {
  return request({
    url: `/admin/order/batchOrderSend`,
    method: 'post',
    data: data
  })
}

// 待发货订单-操作-订单补发
export function againSendOrder(data) {
  return request({
    url: `/admin/order/againSendOrder`,
    method: 'post',
    data: data
  })
} // 待发货订单-操作-批量补发校验
export function batchAgainSendOrderCheck(data) {
  return request({
    url: `/admin/order/batchAgainSendOrderCheck`,
    method: 'post',
    data: data
  })
} // 待发货订单-操作-批量补发
export function batchAgainOrderSend(data) {
  return request({
    url: `/admin/order/batchAgainOrderSend`,
    method: 'post',
    data: data
  })
}

// 科力普订单导入
export function keLiPuImportOrder(data) {
  return request({
    url: `/admin/order/keLiPuImportOrder`,
    method: 'post',
    data: data
  })
}

// 科力普订单导入
export function outSideImportOrder(data) {
  return request({
    url: `/admin/order/importOrder`,
    method: 'post',
    data: data
  })
}
// 待发货订单 状态数量查询
export function queryWaitOrderCount() {
  return request({
    url: `/admin/order/queryWaitOrderCount`,
    method: 'get'
  })
}
