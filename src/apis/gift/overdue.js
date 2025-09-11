import request from '@/utils/request'

// 逾期商城-商城商品列表查询
export function listMallGoods(data) {
  return request({
    url: '/admin/overdueMall/mallGoods/queryOverdueMallGoodsList',
    method: 'post',
    data: data
  })
}

//逾期商城-批量添加商品
export function overdueMallBatchSaveGoods(data) {
  return request({
    url: '/admin/overdueMall/mallGoods/overdueMallBatchSaveGoods',
    method: 'post',
    data: data
  })
}

// 逾期商城-商城商品-上架
export function connectMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/overdueMall/mallGoods/overdueMallBatchConnectMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}

// 逾期商城-商城商品-下架
export function disConnectMallGoods(data) {
  return request({
    url: '/admin/overdueMall/mallGoods/overdueMallBatchDisConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 逾期商城-商城商品-移除
export function deleteMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/overdueMall/mallGoods/overdueMallDeleteMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}

// 逾期商城商品-修改排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/admin/overdueMall/mallGoods/overdueMallUpdateMallGoodsSort',
    method: 'post',
    data: data
  })
}
