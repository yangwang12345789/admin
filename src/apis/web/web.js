import request from '@/utils/request'

// 查询公司咨询信息管理列表
export function listConsultCompany(data) {
  return request({
    url: '/web/consultCompany/queryList',
    method: 'post',
    data: data
  })
}

// 查询销售咨询管理列表
export function listConsultSales(data) {
  return request({
    url: '/web/consultSales/queryList',
    method: 'post',
    data: data
  })
}

// 查询banner管理列表
export function listBanner(data) {
  return request({
    url: '/web/img/queryList',
    method: 'post',
    data: data
  })
}

// 查询banner管理详细
export function getBanner(id) {
  return request({
    url: '/web/img/info?id=' + id,
    method: 'get'
  })
}

// 新增banner管理
export function addBanner(data) {
  return request({
    url: '/web/img/save',
    method: 'post',
    data: data
  })
}

// 修改banner管理
export function updateBanner(data) {
  return request({
    url: '/web/img/update',
    method: 'post',
    data: data
  })
}

// 删除banner管理
export function delBanner(id) {
  return request({
    url: '/web/img/delete',
    method: 'post',
    data: { id }
  })
}

// 查询销售管理列表
export function listSales(data) {
  return request({
    url: '/web/sales/queryList',
    method: 'post',
    data: data
  })
}

// 查询销售管理详细
export function getSalesInfo(id) {
  return request({
    url: '/web/sales/info?id=' + id,
    method: 'get'
  })
}

// 新增销售管理
export function addSales(data) {
  return request({
    url: '/web/sales/save',
    method: 'post',
    data: data
  })
}

// 修改销售管理
export function updateSales(data) {
  return request({
    url: '/web/sales/update',
    method: 'post',
    data: data
  })
}

// 删除销售管理
export function delSales(id) {
  return request({
    url: '/web/sales/delete',
    method: 'post',
    data: { id }
  })
}

// 获取系统所有销售
export function getAllSales() {
  return request({
    url: '/web/sales/queryAllSales',
    method: 'get'
  })
}

export const locationOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '顶部',
    type: 'primary'
  },
  {
    value: 2,
    label: '中部',
    type: 'success'
  }
]
export const locationOptionsMapping = new Map(
  locationOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
