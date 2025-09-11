import request from '@/utils/request'

// 食堂换购-商城商品列表查询
export function listMallGoods(data) {
  return request({
    url: '/admin/canteenMall/mallGoods/queryCanteenMallGoodsList',
    method: 'post',
    data: data
  })
}

// 食堂换购-批量添加商品
export function canteenMallBatchSaveGoods(data) {
  return request({
    url: '/admin/canteenMall/mallGoods/canteenMallBatchSaveGoods',
    method: 'post',
    data: data
  })
}

// 食堂换购-商城商品-上架
export function connectMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/canteenMall/mallGoods/canteenMallBatchConnectMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}

// 食堂换购-商城商品-下架
export function disConnectMallGoods(data) {
  return request({
    url: '/admin/canteenMall/mallGoods/canteenMallBatchDisConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 食堂换购-商城修改排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/admin/canteenMall/mallGoods/canteenMallUpdateMallGoodsSort',
    method: 'post',
    data: data
  })
}

// 食堂换购-商城商品-移除
export function deleteMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/canteenMall/mallGoods/canteenMallDeleteMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}
