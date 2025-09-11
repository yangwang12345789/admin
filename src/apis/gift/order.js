import request from '@/utils/request'

// 商品订单管理列表
export function queryOrderList(data) {
  return request({
    url: '/admin/boxOrder/queryOrderList',
    method: 'post',
    data: data
  })
}

// 礼券订单 状态数量查询
export function queryWaitOrderCount(data) {
  return request({
    url: '/admin/boxOrder/queryUserOrderStatusCount',
    method: 'post',
    data: data
  })
}
