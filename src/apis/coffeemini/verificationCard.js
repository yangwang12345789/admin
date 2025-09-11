import request from '@/utils/request'

// 线下核销卡管理-列表查询
export function queryCoffeeMiniWriteOffCardTempList(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/cardTemp/queryCoffeeMiniWriteOffCardTempList',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-新增卡券
export function saveCoffeeMiniCardTemp(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/cardTemp/saveCoffeeMiniCardTemp',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-修改
export function updateCoffeeMiniCardTemp(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/cardTemp/updateCoffeeMiniCardTemp',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-卡券详情
export function queryCoffeeMiniCardTempInfo(cardTempId) {
  return request({
    url: `/admin/coffeeMiniCard/cardTemp/queryCoffeeMiniCardTempInfo?cardTempId=${cardTempId}`,
    method: 'get'
  })
}

// 线下核销卡管理-生成卡券
export function generateWriteOffCard(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/card/generateWriteOffCard',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-批量激活
export function cardTempBatchActive(cardTempId) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchActive',
    method: 'post',
    data: { cardTempId }
  })
}

// 线下核销卡管理-批量关闭
export function cardTempBatchDisActive(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchDisActive',
    method: 'post',
    data
  })
}

// 线下核销卡管理-删除卡券模板
export function delCardTemp(cardTempId) {
  return request({
    url: '/coffeeMiniManager/cardTemp/deleteCardTemp',
    method: 'post',
    data: { cardTempId }
  })
}

// 线下核销卡管理-修改有效日期
export function updateLimitTimeCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchLimit',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-查看日志
export function queryCardTempLogList(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/queryCardTempLogList',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-查看
// 卡券列表
export function queryCardList(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/card/queryCardList',
    method: 'post',
    data: data
  })
}

// 批量激活卡券
export function cardCodeBatchActive(cardIdList) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchActive',
    method: 'post',
    data: { cardIdList }
  })
}

// 批量关闭卡券
export function cardCodeBatchDisActive(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchDisActive',
    method: 'post',
    data: data
  })
}

// 批量作废卡券
export function cardCodeBatchCanceled(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchCanceled',
    method: 'post',
    data: data
  })
}

// 线下核销卡管理-查看-修改有效期
export function updateBatchLimitTimeCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchLimit',
    method: 'post',
    data: data
  })
}

// 核销记录-列表查询
export function queryCoffeeOfflineCardCheckLogList(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/queryCoffeeOfflineCardCheckLogList',
    method: 'post',
    data: data
  })
}

// 0-上海牌提货券 1-上海牌咖啡卡 2-上海牌自提卡 3-上海牌线下核销卡
export const verificationCardTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 3,
    label: '上海牌线下核销卡',
    type: 'success'
  },
  {
    value: 4,
    label: '上海牌线下刮刮卡',
    type: 'danger'
  }
]
export const verificationCardTypeOptionsMapping = new Map(
  verificationCardTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const cardStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未激活/已关闭',
    type: 'danger'
  },
  {
    value: 1,
    label: '已激活/未使用',
    tyoe: 'success'
  },
  {
    value: 2,
    label: '已使用',
    type: 'info'
  }
]
export const cardStatusOptionsMapping = new Map(
  cardStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const canceledStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  { label: '正常', value: 1, type: 'success' },
  { label: '已作废', value: 2, type: 'danger' }
]
export const canceledStatusOptionsMapping = new Map(
  canceledStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const operateResultStatusOptions = [
  { label: '成功', value: 0, type: 'success' },
  { label: '失败', value: 1, type: 'danger' }
]
export const operateResultStatusMapping = new Map(
  operateResultStatusOptions.map((item) => [+item.value, item])
)
