import request from '@/utils/request'

// 获取当前登录用户全部客户
export function queryAllChannelList() {
  return request({
    url: '/admin/distributorMall/queryAllChannelList',
    method: 'get'
  })
}

// 商品同步-批量新增商品
export function mallBatchSaveGoods(data) {
  return request({
    url: '/admin/distributorMall/moreMall/mallBatchSaveGoods',
    method: 'post',
    data
  })
}

// 商品同步批量修改售价
export function batchUpdateMallGoodsPrice(data) {
  return request({
    url: '/admin/distributorMall/moreMall/batchUpdateMallGoodsPrice',
    method: 'post',
    data
  })
}

// 可选择商品列表
export function queryMallFromGoodsList(data) {
  return request({
    url: '/admin/distributorMall/moreMall/queryMallFromGoodsList',
    method: 'post',
    data
  })
}

//  批量修改价格、批量上下架 选择商品
export function queryMoreMallAllFromGoodsList(data) {
  return request({
    url: '/admin/distributorMall/moreMall/queryMoreMallAllFromGoodsList',
    method: 'post',
    data
  })
}

//根据已选客户查询商城商品信息的
export function queryMoreMallPublicFromGoodsList(data) {
  return request({
    url: '/admin/distributorMall/moreMall/queryMoreMallPublicFromGoodsList',
    method: 'post',
    data
  })
}

// 商品同步批量上下架
export function batchUpdateMallGoodsStatus(data) {
  return request({
    url: '/admin/distributorMall/moreMall/batchUpdateMallGoodsStatus',
    method: 'post',
    data
  })
}

// 商品同步 客户商城复制
export function mallCopy(data) {
  return request({
    url: '/admin/distributorMall/moreMall/mallCopy',
    method: 'post',
    data
  })
}

// 商品同步 批量修改活动
export function batchUpdateMoreMallActive(data) {
  return request({
    url: '/admin/distributorMall/moreMall/batchUpdateMoreMallActive',
    method: 'post',
    data
  })
}
