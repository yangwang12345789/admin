import request from '@/utils/request'

// 未关联卡券管理-列表查询
export function listUnRelevanceCard(data) {
  return request({
    url: '/admin/coffeeMiniCard/unRelevanceCard/queryCardList',
    method: 'post',
    data: data
  })
}

// 未关联卡券管理-卡券新增
export function addUnRelevanceCard(data) {
  return request({
    url: '/admin/coffeeMiniCard/unRelevanceCard/saveCard',
    method: 'post',
    data: data
  })
}

// 未关联卡券管理-关联模板
export function unRelevanceReleTemp(data) {
  return request({
    url: '/admin/coffeeMiniCard/unRelevanceCard/relevanceTemp',
    method: 'post',
    data: data
  })
}

// 未关联卡券管理-项目编码模糊查询上海牌项目信息
export function queryProjectInfoByProjectNo(data) {
  return request({
    url: '/admin/coffeeMiniCard/queryProjectInfoByProjectNo',
    method: 'post',
    data
  })
}

// 未关联卡券管理-根据项目编码和卡券类型 查询 项目卡券数据
export function unRelevanceProjectMiniCardList(data) {
  return request({
    url: '/admin/coffeeMiniCard/unRelevanceCard/queryProjectMiniCardList',
    method: 'post',
    data: data
  })
}

export const unRelevanceOptions = [
  { label: '上海牌提货券', value: 0, name: 'exchangeCardNum' },
  { label: '上海牌充值卡', value: 1, name: 'rechargeCardNum' }
]
