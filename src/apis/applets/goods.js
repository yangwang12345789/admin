import request from '@/utils/request'

// 小程序商城-商城商品列表
export function listMallGoods(data) {
  return request({
    url: '/miniManager/miniMall/queryMallGoodsList',
    method: 'post',
    data: data
  })
}

// 小程序商城-商城商品详情
export function getMallGoodsInfo(miniMallGoodsId) {
  return request({
    url: '/miniManager/miniMall/queryMallGoodsInfo?miniMallGoodsId=' + miniMallGoodsId,
    method: 'get'
  })
}

// 小程序商城-批量新增商品
export function batchConnectGoods(data) {
  return request({
    url: '/miniManager/miniMall/batchConnectGoods',
    method: 'post',
    data: data
  })
}

// 小程序商城-修改商品
export function updateMallGoods(data) {
  return request({
    url: '/miniManager/miniMall/updateMallGoods',
    method: 'post',
    data: data
  })
}

// 小程序商城-修改商品排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/miniManager/miniMall/updateMallGoodsSort',
    method: 'post',
    data: data
  })
}

// 小程序商城-上架商品
export function connectMallGoods(miniMallGoodsIdList) {
  return request({
    url: '/miniManager/miniMall/connectMallGoods',
    method: 'post',
    data: { miniMallGoodsIdList }
  })
}

// 小程序商城-下架商品
export function disConnectMallGoods(data) {
  return request({
    url: '/miniManager/miniMall/disConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 小程序商城-移除商品
export function deleteMallGoods(miniMallGoodsIdList) {
  return request({
    url: '/miniManager/miniMall/deleteMallGoods',
    method: 'post',
    data: { miniMallGoodsIdList }
  })
}

// 小程序商城-可关联商品列表
export function getGoodsList(data) {
  return request({
    url: '/miniManager/miniMall/queryGoodsList',
    method: 'post',
    data: data
  })
}

// 礼物支票商品管理
// 礼物支票-已关联商品列表
export function listMallGiftGoods(data) {
  return request({
    url: '/miniGiftManager/giftGoods/queryMallGoodsList',
    method: 'post',
    data: data
  })
}

// 礼物支票-可关联商品列表
export function listMallGiftGoodsFrom(data) {
  return request({
    url: '/miniGiftManager/giftGoods/queryMallGoodsFrom',
    method: 'post',
    data: data
  })
}

// 礼物支票-批量新增商品
export function batchInsertMiniGiftGoods(data) {
  return request({
    url: '/miniGiftManager/giftGoods/batchInsertMiniGiftGoods',
    method: 'post',
    data: data
  })
}

// 礼物支票-商品详情
export function getMallGiftGoodsInfo(miniGiftGoodsId) {
  return request({
    url: '/miniGiftManager/giftGoods/queryMallGoodsInfo?miniGiftGoodsId=' + miniGiftGoodsId,
    method: 'get'
  })
}

// 礼物支票-修改商品场景
export function updateGiftGoodsScene(data) {
  return request({
    url: '/miniGiftManager/giftGoods/updateScene',
    method: 'post',
    data: data
  })
}

// 礼物支票-修改商品排序
export function updateGiftGoodsSort(data) {
  return request({
    url: '/miniGiftManager/giftGoods/updateGoodsSort',
    method: 'post',
    data: data
  })
}

// 礼物支票-移除商品
export function deleteGiftGoods(miniGiftGoodsIdList) {
  return request({
    url: '/miniGiftManager/giftGoods/deleteGoods',
    method: 'post',
    data: { miniGiftGoodsIdList }
  })
}

// 礼物支票-默认图列表
export function giftImgList() {
  return request({
    url: '/miniGiftCodeManager/giftBanner/queryList',
    method: 'post',
    data: {}
  })
}

// 礼物支票-默认图详情
export function getMallGiftImg(bannerId) {
  return request({
    url: '/miniGiftCodeManager/giftBanner/queryInfo?bannerId=' + bannerId,
    method: 'get'
  })
}

// 礼物支票-默认图修改
export function updateMallGiftImg(data) {
  return request({
    url: '/miniGiftCodeManager/giftBanner/update',
    method: 'post',
    data: data
  })
}

// 完善商品信息
export function perfectGoods(data) {
  return request({
    url: '/miniManager/perfectGoods',
    method: 'post',
    data: data
  })
}
export const appletGoodsStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '待审核',
    type: 'warning'
  },
  {
    value: 1,
    label: '审核驳回',
    type: 'danger'
  },
  {
    value: 2,
    label: '已上架',
    type: 'success'
  },
  {
    value: 3,
    label: '已下架',
    type: 'info'
  }
]

export const appletGoodsStatusOptionsMapping = new Map(
  appletGoodsStatusOptions.map((item) => [+item.value, item])
)
