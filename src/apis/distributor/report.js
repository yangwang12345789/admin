import request from '@/utils/request'

// 商品订单信息查询
export function queryGoodsSalesInfo() {
  return request({
    url: '/admin/distributorData/queryGoodsSalesInfo',
    method: 'get'
  })
}

// 用户量数据信息查询
export function queryUserCountInfo() {
  return request({
    url: '/admin/distributorData/queryUserCountInfo',
    method: 'get'
  })
}

// 分销商排行
export function queryDistributorRank() {
  return request({
    url: '/admin/distributorData/queryDistributorRank',
    method: 'get'
  })
}
