import request from '@/utils/request'

// 小程序商城-商城商品列表
export function listMallGoods(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/queryCoffeeMallGoodsList',
    method: 'post',
    data: data
  })
}

// 小程序商城-商城商品详情
export function getMallGoodsInfo(miniMallGoodsId) {
  return request({
    url: `/admin/coffeeMall/mallGoods/queryCoffeeMallGoodsInfo?mallGoodsId=${miniMallGoodsId}`,
    method: 'get'
  })
}

// 小程序商城-批量新增商品
export function batchConnectGoods(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/coffeeMallBatchSaveGoods',
    method: 'post',
    data: data
  })
}

// 小程序商城-修改商品
export function updateMallGoods(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/coffeeMallUpdateMallGoods',
    method: 'post',
    data: data
  })
}

// 小程序商城-修改商品排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/coffeeMallUpdateMallGoodsSort',
    method: 'post',
    data: data
  })
}

// 小程序商城-上架商品
export function connectMallGoods(miniMallGoodsIdList) {
  return request({
    url: '/admin/coffeeMall/mallGoods/coffeeMallBatchConnectMallGoods',
    method: 'post',
    data: { mallGoodsIdList: miniMallGoodsIdList }
  })
}

// 小程序商城-下架商品
export function disConnectMallGoods(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/coffeeMallBatchDisConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 小程序商城-移除商品
export function deleteMallGoods(miniMallGoodsIdList) {
  return request({
    url: '/admin/coffeeMall/mallGoods/coffeeMallDeleteMallGoods',
    method: 'post',
    data: { mallGoodsIdList: miniMallGoodsIdList }
  })
}

// 小程序商城-可关联商品列表
export function getGoodsList(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/queryCoffeeMallFromGoodsList',
    method: 'post',
    data: data
  })
}
// 默认图列表
export function defaultImgList() {
  return request({
    url: '/admin/coffeeMall/queryCoffeeMiniImgList',
    method: 'get'
  })
}

// 默认图更新
export function defaultImgUpdate(data) {
  return request({
    url: '/admin/coffeeMall/updateCoffeeMiniImg',
    method: 'post',
    data: data
  })
}

// 查询默认图详情
export function defaultImgInfo(bannerId) {
  return request({
    url: `/admin/coffeeMall/queryCoffeeMiniImgInfo?bannerId=${bannerId}`,
    method: 'get'
  })
}
export const coffeeGoodsStatusOptions = [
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

export const coffeeGoodsStatusOptionsMapping = new Map(
  coffeeGoodsStatusOptions.map((item) => [+item.value, item])
)
