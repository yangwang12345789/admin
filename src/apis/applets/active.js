import request from '@/utils/request'

// 查询活动列表
export function listActive(data) {
  return request({
    url: '/miniManager/active/queryList',
    method: 'post',
    data: data
  })
}

// 查询活动详情
export function getActive(miniActiveId) {
  return request({
    url: '/miniManager/active/info?miniActiveId=' + miniActiveId,
    method: 'get'
  })
}

// 新增活动
export function addActive(data) {
  return request({
    url: '/miniManager/active/save',
    method: 'post',
    data: data
  })
}

// 修改活动
export function updateActive(data) {
  return request({
    url: '/miniManager/active/update',
    method: 'post',
    data: data
  })
}

// 更新排序
export function updateActiveSort(data) {
  return request({
    url: '/miniManager/active/updateSort',
    method: 'post',
    data: data
  })
}

// 更新排序
export function updateMallActiveGoodsSort(data) {
  return request({
    url: '/miniManager/active/updategoodsSort',
    method: 'post',
    data: data
  })
}

// 商城活动移除商城活动商品
export function delMallActiveGoods(data) {
  return request({
    url: '/mall/active/delMallActiveGoods',
    method: 'post',
    data: data
  })
}

// 活动关联商品列表（查看商品）
export function activeGoodsList(data) {
  return request({
    url: '/miniManager/query/activeGoodsList',
    method: 'post',
    data: data
  })
}

// 活动管理-活动可关联商品列表
export function activeFromGoodsList(data) {
  return request({
    url: '/miniManager/query/activeFromGoodsList',
    method: 'post',
    data: data
  })
}

// 活动关联商品接口-批量
export function activeBatchConnect(data) {
  return request({
    url: '/miniManager/active/batchConnectGoods',
    method: 'post',
    data: data
  })
}

// 活动取消关联商品接口-批量
export function activeDisBatchConnect(data) {
  return request({
    url: '/miniManager/active/disBatchConnectGoods',
    method: 'post',
    data: data
  })
}

// 活动列表-修改已关联商品排序号
export function updateActiveGoodsSort(data) {
  return request({
    url: '/miniManager/activeGoods/updateSort',
    method: 'post',
    data: data
  })
}

// 活动-活动关联国家列表
export function activeCountryList(data) {
  return request({
    url: '/miniManager/query/activeCountryList',
    method: 'post',
    data: data
  })
}

// 活动管理-活动可关联国家列表
export function activeFormCountryList(data) {
  return request({
    url: '/miniManager/query/activeFormCountryList',
    method: 'post',
    data: data
  })
}

// 活动列表-批量关联国家
export function batchConnectCountry(data) {
  return request({
    url: '/miniManager/active/batchConnectCountry',
    method: 'post',
    data: data
  })
}

// 活动列表-批量取消关联国家
export function disBatchConnectCountry(data) {
  return request({
    url: '/miniManager/active/disBatchConnectCountry',
    method: 'post',
    data: data
  })
}

// 活动列表-修改已关联国家排序号
export function updateActiveCountrySort(data) {
  return request({
    url: '/miniManager/activeCountry/updateSort',
    method: 'post',
    data: data
  })
}

// 活动列表-修改国家精选状态
export function updateCountryChoiceness(miniActiveCountryId, choicenessStatus) {
  return request({
    url: '/miniManager/active/updateCountryChoiceness',
    method: 'post',
    data: { miniActiveCountryId, choicenessStatus }
  })
}
