import request from '@/utils/request'

// 太保科技订单-列表查询
export function queryDaKaOrderLogisticsPushList(data) {
  return request({
    url: '/admin/daKaOrderLogisticsPush/queryOrderPushDakaList',
    method: 'post',
    data: data
  })
}

// 太保科技订单-批量推送
export function batchPushDaKaOrderLogistics(data) {
  return request({
    url: '/admin/daKaOrderLogisticsPush/batchPushDaKaOrderLogistics',
    method: 'post',
    data: data
  })
}

// 太保科技订单-推送记录
export function queryDaKaOrderPushLogList(data) {
  return request({
    url: '/admin/daKaOrderLogisticsPush/queryOrderPushDakaLogList',
    method: 'post',
    data: data
  })
}

export function queryOrderPushDakaStatusCount() {
  return request({
    url: '/admin/daKaOrderLogisticsPush/queryOrderPushDakaStatusCount',
    method: 'get'
  })
}
