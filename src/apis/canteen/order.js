import request from '@/utils/request'

// 商品订单管理列表
export function queryOrderList(data) {
  return request({
    url: '/admin/canteenOrder/queryOrderList',
    method: 'post',
    data: data
  })
}

//  食堂换购订单 状态数量查询
export function queryWaitOrderCount(data) {
  return request({
    url: '/admin/canteenOrder/queryUserOrderStatusCount',
    method: 'post',
    data: data
  })
}
