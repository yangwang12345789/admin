import request from '@/utils/request'

// 线下刮刮卡管理-列表查询
export function queryCoffeeMiniWriteOffCardTempList(data) {
  return request({
    url: '/admin/coffeeScratchOffCard/cardTemp/queryCoffeeMiniScratchOffCardTempList',
    method: 'post',
    data: data
  })
}

// 线下刮刮卡管理-新增卡券
export function generateScratchOffCard(data) {
  return request({
    url: '/admin/coffeeScratchOffCard/cardTemp/generateScratchOffCard',
    method: 'post',
    data: data
  })
}

// 线下刮刮卡管理-修改
export function updateCoffeeMiniCardTemp(data) {
  return request({
    url: '/admin/coffeeScratchOffCard/cardTemp/updateCoffeeMiniCardTemp',
    method: 'post',
    data: data
  })
}

// 线下刮刮卡管理-卡券详情
export function queryCoffeeMiniCardTempInfo(cardTempId) {
  return request({
    url: `/admin/coffeeMiniCard/cardTemp/queryCoffeeMiniCardTempInfo?cardTempId=${cardTempId}`,
    method: 'get'
  })
}

// 线下刮刮卡管理-生成卡券
export function generateWriteOffCard(data) {
  return request({
    url: '/admin/coffeeWriteOffCard/card/generateWriteOffCard',
    method: 'post',
    data: data
  })
}

// 线下刮刮卡管理-批量激活
export function cardTempBatchActive(cardTempId) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchActive',
    method: 'post',
    data: { cardTempId }
  })
}

// 线下刮刮卡管理-批量关闭
export function cardTempBatchDisActive(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchDisActive',
    method: 'post',
    data
  })
}

// 线下刮刮卡管理-删除卡券模板
export function delCardTemp(cardTempId) {
  return request({
    url: '/coffeeMiniManager/cardTemp/deleteCardTemp',
    method: 'post',
    data: { cardTempId }
  })
}

// 线下刮刮卡管理-修改有效日期
export function updateLimitTimeCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/batchLimit',
    method: 'post',
    data: data
  })
}

// 线下刮刮卡管理-查看日志
export function queryCardTempLogList(data) {
  return request({
    url: '/admin/coffeeMiniCard/cardTemp/queryCardTempLogList',
    method: 'post',
    data: data
  })
}

// 线下刮刮卡管理-查看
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

// 线下刮刮卡管理-查看-修改有效期
export function updateBatchLimitTimeCardTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/card/batchLimit',
    method: 'post',
    data: data
  })
}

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

export const levelMap = {
  0: '特等奖',
  1: '一等奖',
  2: '二等奖',
  3: '三等奖',
  4: '四等奖',
  5: '安慰奖'
}

export const awardLevelOptions = [
  {
    value: '',
    label: '全部'
  },
  { label: '特等奖', value: 0, type: 'success' },
  { label: '一等奖', value: 1, type: 'danger' },
  { label: '二等奖', value: 2, type: 'info' },
  { label: '三等奖', value: 3, type: 'primary' },
  { label: '四等奖', value: 4, type: 'warning' },
  { label: '安慰奖', value: 5, type: 'danger' }
]
export const awardLevelOptionsMapping = new Map(
  awardLevelOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
