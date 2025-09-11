import request from '@/utils/request'

// 查询活动列表
export function listActive(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/queryCoffeeMallActiveList',
    method: 'post',
    data: data
  })
}

// 查询活动详情
export function getActive(miniActiveId) {
  return request({
    url: `/admin/coffeeMall/mallActive/queryCoffeeMallActiveInfo?mallActiveId=${miniActiveId}`,
    method: 'get'
  })
}

// 新增活动
export function addActive(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/saveCoffeeMallActive',
    method: 'post',
    data: data
  })
}

// 修改活动
export function updateActive(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/updateCoffeeMallActive',
    method: 'post',
    data: data
  })
}

// 删除活动
export function delActive(mallActiveId) {
  return request({
    url: '/admin/coffeeMall/mallActive/deleteCoffeeMallActive',
    method: 'post',
    data: { mallActiveId }
  })
}

// 更新排序
export function updateActiveSort(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/updateCoffeeMallActiveSort',
    method: 'post',
    data: data
  })
}

// 活动管理-修改活动状态
export function updateMallActiveStatus(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/updateCoffeeMallActiveStatus',
    method: 'post',
    data: data
  })
}

// 活动管理-修改首页活动状态
export function updateMallHomeActiveStatus(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/coffeeMallUpdateMallActiveHomeShow',
    method: 'post',
    data: data
  })
}

// 活动关联商品列表（查看商品）
export function activeGoodsList(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/queryCoffeeMallActiveGoodsList',
    method: 'post',
    data: data
  })
}

// 活动管理-查看商品-可关联商品列表查询
export function activeFromGoodsList(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/queryCoffeeMallActiveFromGoodsList',
    method: 'post',
    data: data
  })
}

// 活动管理-查看商品-新增商品
export function activeBatchConnect(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/coffeeMallBatchInsertMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 活动列表-修改已关联商品排序号
export function updateActiveGoodsSort(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/coffeeMallUpdateMallActiveGoodsSort',
    method: 'post',
    data: data
  })
}

// 活动管理-查看商品-移除商品
export function activeDisBatchConnect(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/deleteCoffeeMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 活动管理-活动关联商品详情查询
export function getActiveGoodsInfo(mallActiveGoodsId) {
  return request({
    url: `/admin/coffeeMall/mallActive/queryCoffeeActiveGoodsInfo?mallActiveGoodsId=${mallActiveGoodsId}`,
    method: 'get'
  })
}

// 活动管理-活动关联商品-修改精选标签
export function updateHandpickLabel(data) {
  return request({
    url: '/admin/coffeeMall/mallActive/updateHandpickLabel',
    method: 'post',
    data: data
  })
}

// 活动管理-预览
export function queryActivePreviewInfo() {
  return request({
    url: '/admin/coffeeMall/mallActive/queryActivePreviewInfo',
    method: 'get'
  })
}

// 活动管理-选择商品
export function queryCoffeeMallGoodsListByName(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/queryCoffeeMallGoodsListByName',
    method: 'post',
    data: data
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
    value: 6,
    label: '推荐活动'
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
