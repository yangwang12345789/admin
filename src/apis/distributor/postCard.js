import request from '@/utils/request'

// 海报管理-列表查询
export function queryPosterList(data) {
  return request({
    url: '/admin/distributorPoster/queryPosterList',
    method: 'post',
    data: data
  })
}

//海报管理-详情查询
export function queryPosterInfo(posterId) {
  return request({
    url: `/admin/distributorPoster/queryPosterInfo?posterId=${posterId}`,
    method: 'get'
  })
}

// 海报管理-新增
export function savePoster(data) {
  return request({
    url: '/admin/distributorPoster/savePoster',
    method: 'post',
    data: data
  })
}

// 海报管理-修改
export function updatePoster(data) {
  return request({
    url: '/admin/distributorPoster/updatePoster',
    method: 'post',
    data: data
  })
}

// 根据分销商名称模糊搜索分销商信息
export function queryDistributorListByName(data) {
  return request({
    url: '/admin/distributor/queryDistributorListByName',
    method: 'post',
    data: data
  })
}

// 模糊筛选指定分销商下分销商客户
export function queryChannelByName(data) {
  return request({
    url: '/admin/distributor/queryChannelByName',
    method: 'post',
    data: data
  })
}

// 分销商模糊搜索已上架商城商品
export function queryMallGoodsListByName(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/queryMallGoodsListByName',
    method: 'post',
    data: data
  })
}

// 获取海报编码

export function queryPosterNo(channelId) {
  return request({
    url: `/admin/distributorPoster/queryPosterNo?channelId=${channelId}`,
    method: 'get'
  })
}
