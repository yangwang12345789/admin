import request from '@/utils/request'

// 查询电子券模板列表
export function listCardTemp(data) {
  return request({
    url: '/admin/goodsCard/queryGoodsCardTempList',
    method: 'post',
    data: data
  })
}

// 查询电子券模板详细
export function getCardTemp(cardTempId) {
  return request({
    url: `/admin/goodsCard/queryGoodsCardTempInfo?cardTempId=${cardTempId}`,
    method: 'get'
  })
}

// 新增电子券模板
export function addCardTemp(data) {
  return request({
    url: '/admin/goodsCard/saveGoodsCardTemp',
    method: 'post',
    data: data
  })
}

// 修改电子券模板
export function updateCardTemp(data) {
  return request({
    url: '/admin/goodsCard/updateGoodsCardTemp',
    method: 'post',
    data: data
  })
}

// 删除电子券模板
export function delCardTemp(cardTempId) {
  const data = {
    cardTempId
  }
  return request({
    url: '/admin/goodsCard/deleteGoodsCardTemp',
    method: 'post',
    data: data
  })
}

// 查询电子券列表
export function listCard(data) {
  return request({
    url: '/admin/goodsCard/queryCardList',
    method: 'post',
    data: data
  })
}

// 查询电子券详细
export function getCard(cardId) {
  return request({
    url: `/admin/goodsCard/queryCardInfo?cardId=${cardId}`,
    method: 'get'
  })
}

// 新增电子券
export function addCard(data) {
  return request({
    url: '/admin/goodsCard/saveGoodsCard',
    method: 'post',
    data: data
  })
}

// 修改电子券
export function updateCard(data) {
  return request({
    url: '/admin/goodsCard/updateGoodsCard',
    method: 'post',
    data: data
  })
}

// 删除电子券
export function delCard(cardId) {
  const data = {
    cardId
  }
  return request({
    url: '/admin/goodsCard/deleteGoodsCard',
    method: 'post',
    data: data
  })
}

// 电子券导入
export function cardImport(data) {
  return request({
    url: '/admin/goodsCard/batchImportCard',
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
    value: 1,
    label: '未兑换',
    type: 'danger'
  },
  {
    value: 2,
    label: '已兑换',
    tyoe: 'success'
  }
]
export const cardStatusOptionsMapping = new Map(
  cardStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const cardTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '普通电子券',
    type: 'success'
  },
  {
    value: 1,
    label: '门店现金卡',
    type: 'danger'
  }
]
export const cardTypeOptionsMapping = new Map(
  cardTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
