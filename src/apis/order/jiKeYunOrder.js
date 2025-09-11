import request from '@/utils/request'

// 吉客云推送订单-列表查询
export function queryJiKeYunMatchingOrderDetailList(data) {
  return request({
    url: '/jiKeYun/queryJiKeYunMatchingOrderList',
    method: 'post',
    data: data
  })
}

// 订单同步至吉客云
export function batchMatchJiKeYunOrderDetail() {
  return request({
    url: '/jiKeYun/batchMatchJiKeYunOrderDetail',
    method: 'get'
  })
}

//  吉客云推送订单-批量勾选推送
export function rePushJiKeYunOrderDetail(data) {
  return request({
    url: '/jiKeYun/rePushJiKeYunOrderDetail',
    method: 'post',
    data: data
  })
}
// 吉客云推送订单-批量勾选更新订单
export function chooseBatchMatchSendInfo(data) {
  return request({
    url: '/jiKeYun/chooseBatchMatchSendInfo',
    method: 'post',
    data: data
  })
}

// 吉客云推送订单-全量更新订单
export function batchMatchSendInfo() {
  return request({
    url: '/jiKeYun/batchMatchSendInfo',
    method: 'get'
  })
}

export function queryAuditPayOrderStatisticsData() {
  return request({
    url: '/jiKeYun/batchMatchSendInfo',
    method: 'get'
  })
}
