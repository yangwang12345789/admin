import request from '@/utils/request'

// 查询活动列表
export function listActive(data) {
  return request({
    url: '/admin/distributorMall/mallActive/queryMallActiveList',
    method: 'post',
    data: data
  })
}

// 查询活动详情
export function getActive(mallActiveId) {
  return request({
    url: `/admin/distributorMall/mallActive/queryMallActiveInfo?mallActiveId=${mallActiveId}`,
    method: 'get'
  })
}

// 新增活动
export function addActive(data) {
  return request({
    url: '/admin/distributorMall/mallActive/saveMallActive',
    method: 'post',
    data: data
  })
}

// 修改活动
export function updateActive(data) {
  return request({
    url: '/admin/distributorMall/mallActive/updateMallActive',
    method: 'post',
    data: data
  })
}

// 删除活动
export function delActive(mallActiveId) {
  return request({
    url: '/admin/distributorMall/mallActive/deleteMallActive',
    method: 'post',
    data: { mallActiveId }
  })
}

// 更新排序
export function updateActiveSort(data) {
  return request({
    url: '/admin/distributorMall/mallActive/updateMallActiveSort',
    method: 'post',
    data: data
  })
}

// 活动管理-修改活动状态
export function updateMallActiveStatus(data) {
  return request({
    url: '/admin/distributorMall/mallActive/updateMallActiveStatus',
    method: 'post',
    data: data
  })
}

// 活动管理-修改首页活动状态
export function updateMallHomeActiveStatus(data) {
  return request({
    url: '/admin/distributorMall/mallActive/updateMallActiveHomeShow',
    method: 'post',
    data: data
  })
}

// 活动关联商品列表（查看商品）
export function activeGoodsList(data) {
  return request({
    url: '/admin/distributorMall/mallActive/queryMallActiveGoodsList',
    method: 'post',
    data: data
  })
}

// 活动管理-查看商品-可关联商品列表查询
export function activeFromGoodsList(data) {
  return request({
    url: '/admin/distributorMall/mallActive/queryMallActiveFromGoodsList',
    method: 'post',
    data: data
  })
}

// 活动管理-查看商品-新增商品
export function activeBatchConnect(data) {
  return request({
    url: '/admin/distributorMall/mallActive/batchInsertMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 活动列表-修改已关联商品排序号
export function updateActiveGoodsSort(data) {
  return request({
    url: '/admin/distributorMall/mallActive/updateMallActiveGoodsSort',
    method: 'post',
    data: data
  })
}

// 活动管理-查看商品-移除商品
export function activeDisBatchConnect(data) {
  return request({
    url: '/admin/distributorMall/mallActive/deleteMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 活动管理-预览
export function queryActivePreviewInfo(mallId) {
  return request({
    url: `/admin/distributorMall/mallActive/queryActivePreviewInfo?mallId=${mallId}`,
    method: 'get'
  })
}

// 活动管理-选择商品
export function queryCoffeeMallGoodsListByName(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/queryMallGoodsListByName',
    method: 'post',
    data: data
  })
}

// 活动管理-活动关联商品-精选标签详情
export function queryActiveGoodsInfo(data) {
  return request({
    url: `/admin/distributorMall/mallActive/queryActiveGoodsInfo`,
    method: 'get'
  })
}

// 活动管理-活动关联商品-修改精选标签
export function updateHandpickLabel(data) {
  return request({
    url: '/admin/distributorMall/mallActive/updateHandpickLabel',
    method: 'post',
    data: data
  })
}

// 活动管理-活动关联商品-精选标签详情
export function getActiveGoodsInfo(mallActiveGoodsId) {
  return request({
    url: `/admin/distributorMall/mallActive/queryActiveGoodsInfo?mallActiveGoodsId=${mallActiveGoodsId}`,
    method: 'get'
  })
}
export const activeFloorOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: 'Banner轮播区'
  },
  {
    value: 4,
    label: '活动区'
  },

  {
    value: 7,
    label: '品牌介绍活动区'
  }
]
export const activeFloorOptionsMapping = new Map(
  activeFloorOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const activeJumpOptions = [
  {
    value: 1,
    label: '商品详情'
  },
  {
    value: 2,
    label: '商品列表'
  },
  {
    value: 3,
    label: '不跳转'
  }
]
export const activeJumpOptionsMapping = new Map(
  activeJumpOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const activeStatusOptions = [
  {
    value: 0,
    label: '关闭',
    type: 'danger'
  },
  {
    value: 1,
    label: '开启',
    type: 'success'
  }
]
export const activeStatusOptionsMapping = new Map(
  activeStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
