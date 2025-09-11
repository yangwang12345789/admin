import request from '@/utils/request'

// 数据子字典类型查询
export function queryDictTypeList() {
  return request({
    url: `/admin/sysDict/queryDictTypeList`,
    method: 'get'
  })
}

// 数据子字典-列表
export function queryDictItemList(data) {
  return request({
    url: '/admin/sysDict/queryDictItemList',
    method: 'post',
    data: data
  })
}

// 数据子字典-详情
export function queryDictItemInfo(itemId) {
  return request({
    url: `/admin/sysDict/queryDictItemInfo?itemId=${itemId}`,
    method: 'get'
  })
}

// 数据子字典-新增
export function saveDictItem(data) {
  return request({
    url: '/admin/sysDict/saveDictItem',
    method: 'post',
    data: data
  })
}

// 数据子字典-修改
export function updateDictItem(data) {
  return request({
    url: '/admin/sysDict/updateDictItem',
    method: 'post',
    data: data
  })
}

// 数据子字典-删除
export function deleteDictItem(itemId) {
  return request({
    url: '/admin/sysDict/deleteDictItem',
    method: 'post',
    data: { itemId }
  })
}

// 分销商标签查询
export function queryDistributorLabelList(data) {
  return request({
    url: '/admin/distributor/queryDistributorLabelList',
    method: 'post',
    data
  })
}

// 分销商客户标签查询
export function queryChannelLabelList(data) {
  return request({
    url: '/admin/distributor/queryChannelLabelList',
    method: 'post',
    data
  })
}
