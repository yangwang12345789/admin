import request from '@/utils/request'

// 查询平台信息列表
export function listPlatform(data) {
  return request({
    url: '/admin/customer/queryPlatformList',
    method: 'post',
    data: data
  })
}

// 查询平台信息详细
export function getPlatform(pid) {
  return request({
    url: `/admin/customer/queryPlatformById`,
    method: 'post',
    data: { pid }
  })
}

// 模糊查询所有平台数据
export function queryAllPlatform(data) {
  return request({
    url: `/admin/customer/queryAllPlatform`,
    method: 'post',
    data
  })
}

// 查询平台详情根据名称
export function queryPlatformByName(data) {
  return request({
    url: `/admin/customer/queryPlatformByName`,
    method: 'post',
    data
  })
}

// 新增平台信息
export function addPlatform(data) {
  return request({
    url: '/admin/customer/savePlatform',
    method: 'post',
    data: data
  })
}

// 修改平台信息
export function updatePlatform(data) {
  return request({
    url: '/admin/customer/updatePlatform',
    method: 'post',
    data: data
  })
}

// 删除平台信息
export function delPlatform(pid) {
  return request({
    url: '/admin/customer/deletePlatform',
    method: 'post',
    data: { pid }
  })
}
