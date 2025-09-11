import request from '@/utils/request'

// 卡券管理-列表查询
export function listCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/queryCoffeeMiniCardTempList',
    method: 'post',
    data: data
  })
}

// 卡券管理-批量激活
export function cardTempBatchActive(cardTempId) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchActive',
    method: 'post',
    data: { cardTempId }
  })
}

// 卡券管理-批量关闭
export function cardTempBatchDisActive(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchDisActive',
    method: 'post',
    data
  })
}

// 卡券管理-详情
export function getCardTemp(cardTempId) {
  return request({
    url: `/admin/coffeeMiniCard/cardTemp/queryCoffeeMiniCardTempInfo?cardTempId=${cardTempId}`,
    method: 'get'
  })
}

// 卡券管理-修改卡券模板
export function updateCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/updateCoffeeMiniCardTemp',
    method: 'post',
    data: data
  })
}

// 卡券管理-删除卡券模板
export function delCardTemp(cardTempId) {
  return request({
    url: '/coffeeMiniManager/cardTemp/deleteCardTemp',
    method: 'post',
    data: { cardTempId }
  })
}

// 卡券管理-修改有效日期
export function updateLimitTimeCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchLimit',
    method: 'post',
    data: data
  })
}

// 卡券管理-延期记录
export function cardLimitLogList(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/queryLimitLogList',
    method: 'post',
    data: data
  })
}

// 卡券管理-查看
// 卡券列表
export function listCardCode(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/queryCardList',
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

// 卡券管理-查看-修改有效期
export function updateBatchLimitTimeCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchLimit',
    method: 'post',
    data: data
  })
}

// 卡券管理-查看日志
export function queryCardTempLogList(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/queryCardTempLogList',
    method: 'post',
    data: data
  })
}

// 查看卡券-列表  操作-查看日志
export function queryCardLogList(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/queryCardLogList',
    method: 'post',
    data: data
  })
}

// 查看卡券-列表  操作-批量备注
export function batchRemark(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchRemark',
    method: 'post',
    data: data
  })
}

export const coffeeCardTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '上海牌提货券',
    type: 'warning'
  },
  {
    value: 1,
    label: '上海牌充值卡',
    type: 'success'
  }
]
export const coffeeCardTypeOptionsMapping = new Map(
  coffeeCardTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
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
