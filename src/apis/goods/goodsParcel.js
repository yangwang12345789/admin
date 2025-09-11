import request from '@/utils/request'

// 组合品列表
export function listGoodsParcel(data) {
  return request({
    url: '/admin/goodsGroup/queryGoodsGroupList',
    method: 'post',
    data: data
  })
}

// 查询组合商品详细
export function queryGoodsGroupInfo(goodsId) {
  return request({
    url: `/admin/goodsGroup/queryGoodsGroupInfo?goodsId=${goodsId}`,
    method: 'get'
  })
}

// 新增组合商品
export function addGoodsParcel(data) {
  return request({
    url: '/admin/goodsGroup/saveGoodsGroup',
    method: 'post',
    data: data
  })
}

// 修改组合商品
export function updateGoodsParcel(data) {
  return request({
    url: '/admin/goodsGroup/updateGoodsGroup',
    method: 'post',
    data: data
  })
}

// 删除组合品
export function delGoodsMerge(goodsId) {
  return request({
    url: '/admin/goodsGroup/deleteGoodsGroup',
    method: 'post',
    data: { goodsId }
  })
}

// 商城情况
export function listMergeGoodsMall(data) {
  return request({
    url: '/admin/goodsGroup/queryConnectMallList',
    method: 'post',
    data: data
  })
}

// 完善商品信息
export function perfectGoods(data) {
  return request({
    url: '/admin/goods/perfectGoods',
    method: 'post',
    data: data
  })
}

// 编辑按钮校验
export function updateGoodsGroupCheck(data) {
  return request({
    url: '/admin/goodsGroup/updateGoodsGroupCheck',
    method: 'post',
    data: data
  })
}

export const skuChooseStatusOptions = [
  {
    value: 1,
    label: '不可选'
  },
  {
    value: 2,
    label: '可选'
  }
]
