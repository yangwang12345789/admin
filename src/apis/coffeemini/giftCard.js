import request from '@/utils/request'

// 线下礼物卡-列表查询
export function queryGiftCardTempList(data) {
  return request({
    url: '/admin/coffeeGift/cardTemp/queryGiftCardTempList',
    method: 'post',
    data: data
  })
}

// 线下礼物卡-详情
export function queryGiftCardTempInfo(cardTempId) {
  return request({
    url: `/admin/coffeeGift/cardTemp/queryGiftCardTempInfo?cardTempId=${cardTempId}`,
    method: 'get'
  })
}

// 线下礼物卡-新增
export function saveGiftCardTemp(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/saveGiftCardTemp`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-修改
export function updateGiftCardTemp(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/updateGiftCardTemp`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-删除
export function deleteGiftCardTemp(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/deleteGiftCardTemp`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-生成线下礼物卡
export function generateCoffeeGiftCard(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/generateCoffeeGiftCard`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-批量激活
export function batchActive(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/batchActive`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-批量关闭
export function batchDisActive(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/batchDisActive`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-查看-列表查询
export function queryCoffeeGiftCardList(data) {
  return request({
    url: `/admin/coffeeGift/giftCard/queryCoffeeGiftCardList`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-查看-批量激活
export function viewbatchActive(data) {
  return request({
    url: `/admin/coffeeGift/giftCard/batchActive`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-查看-批量关闭
export function viewbatchDisActive(data) {
  return request({
    url: `/admin/coffeeGift/giftCard/batchDisActive`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-查看-批量备注
export function batchRemark(data) {
  return request({
    url: `/admin/coffeeGift/card/batchRemark`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-线下礼物卡查询
export function queryCoffeeGiftCardDataList(data) {
  return request({
    url: `/admin/coffeeGift/giftCard/queryCoffeeGiftCardDataList`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-查看-查看日志
export function queryGiftCardMiniCoffeeGiftCardLog(data) {
  return request({
    url: `/admin/coffeeGift/giftCard/queryMiniCoffeeGiftCardLog`,
    method: 'post',
    data: data
  })
}

// 线下礼物卡-查看日志
export function queryMiniCoffeeGiftTempLog(data) {
  return request({
    url: `/admin/coffeeGift/cardTemp/queryMiniCoffeeGiftTempLog`,
    method: 'post',
    data: data
  })
}

//线下礼物卡订单列表查询
export function queryGiftCardOrderList(data) {
  return request({
    url: `/admin/coffeeGift/queryGiftCardOrderList`,
    method: 'post',
    data: data
  })
}

//线下礼物卡订单-状态数量查询
export function queryGiftOrderStatusCount(data) {
  return request({
    url: `/admin/coffeeGift/queryGiftOrderStatusCount`,
    method: 'post',
    data: data
  })
}

// 礼物卡状态
export const giftCardStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    type: 'danger',
    label: '未激活'
  },
  {
    value: 1,
    type: 'success',
    label: '已激活'
  }
]
export const giftCardStatusOptionsMapping = new Map(
  giftCardStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

//礼物卡类型
export const cardTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    type: 'danger',
    label: '经典礼物卡'
  },
  {
    value: 1,
    type: 'success',
    label: '录音礼物卡'
  }
]
export const cardTypeOptionsMapping = new Map(
  cardTypeOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const convertOrderStatusOptions = [
  { label: '全部', value: '', name: 'allCount' },
  { label: '待领取', value: 1, name: 'waitReceiveCount', type: 'danger' },
  { label: '已领取', value: 2, name: 'alreadyReceiveCount', type: 'success' }
]
export const convertOrderStatusOptionsMapping = new Map(
  convertOrderStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const useStatusOptions = [
  { label: '全部', value: '', name: 'allCount' },
  { label: '未使用', value: 0, type: 'warning' },
  { label: '已支付待录音', value: 1, type: 'danger' },
  { label: '待领取', value: 2, type: 'danger' },
  { label: '已完成', value: 3, type: 'success' }
]
export const useStatusOptionsMapping = new Map(
  useStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
