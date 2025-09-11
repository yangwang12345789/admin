import request from '@/utils/request'

// 积分商城-商城商品列表查询
export function listMallGoods(data) {
  return request({
    url: '/admin/externalMall/mallGoods/queryExternalMallGoodsList',
    method: 'post',
    data: data
  })
}

// 积分商城-批量添加商品
export function externalMallBatchSaveGoods(data) {
  return request({
    url: '/admin/externalMall/mallGoods/externalMallBatchSaveGoods',
    method: 'post',
    data: data
  })
}

// 积分商城-商城商品-上架
export function connectMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/externalMall/mallGoods/externalMallBatchConnectMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}

// 积分商城-商城商品-下架
export function disConnectMallGoods(data) {
  return request({
    url: '/admin/externalMall/mallGoods/externalMallBatchDisConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 积分商城-商城修改排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/admin/externalMall/mallGoods/externalMallUpdateMallGoodsSort',
    method: 'post',
    data: data
  })
}

// 积分商城-商城商品-移除
export function deleteMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/externalMall/mallGoods/externalMallDeleteMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}
