import request from '@/utils/request'

// 商品订单管理列表
export function goodsOrderList(data) {
  return request({
    url: '/admin/boxOrder/queryOrderList',
    method: 'post',
    data: data
  })
}
// 查询订单详情--未完成
export function getOrder(odId) {
  return request({
    url: '/order/query/info?odId=' + odId,
    method: 'get'
  })
}
