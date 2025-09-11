import request from '@/utils/request'

// 活动商品-列表查询
export function mallActiveGoodsList(data) {
  return request({
    url: '/admin/boxMall/mallActive/queryBoxMallActiveGoodsList',
    method: 'post',
    data: data
  })
}

// 活动商品-活动可关联商品列表查询
export function getActiveFromGoodsList(data) {
  return request({
    url: '/admin/boxMall/mallActive/queryBoxMallActiveFromGoodsList',
    method: 'post',
    data: data
  })
}

// 商城关联活动商品新增
export function batchInsertMallActiveGoods(data) {
  return request({
    url: '/admin/boxMall/mallActive/boxMallBatchInsertMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 商城活动商品排序变更
export function updateMallActiveGoodsSort(data) {
  return request({
    url: 'admin/boxMall/mallActive/boxMallUpdateMallActiveGoodsSort',
    method: 'post',
    data: data
  })
}

// 商城活动移除商城活动商品
export function delMallActiveGoods(data) {
  return request({
    url: '/admin/boxMall/mallActive/deleteBoxMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 活动管理-修改首页活动状态
export function boxMallUpdateMallActiveHomeShow(data) {
  return request({
    url: '/admin/boxMall/mallActive/boxMallUpdateMallActiveHomeShow',
    method: 'post',
    data: data
  })
}

export const tabsActiveOptions = [
  {
    value: 1,
    label: '进行中',
    name: 'active'
  },
  {
    value: 0,
    label: '未开启',
    name: 'unActive'
  }
]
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
