import request from '@/utils/request'

// 查询客户信息列表
export function listCustomer(data) {
  return request({
    url: '/admin/customer/queryCustomerList',
    method: 'post',
    data: data
  })
}

// 查询客户信息详细
export function getCustomer(customerId) {
  return request({
    url: `/admin/customer/queryCustomerById`,
    method: 'post',
    data: {
      customerId
    }
  })
}
// 模糊查询所有客户数据
export function queryAllCustomer(data) {
  return request({
    url: `/admin/customer/queryAllCustomer`,
    method: 'post',
    data
  })
}
// 查询客户详情根据名称
export function queryCustomerByName(data) {
  return request({
    url: `/admin/customer/queryCustomerByName`,
    method: 'post',
    data
  })
}

// 新增客户信息
export function addCustomer(data) {
  return request({
    url: '/admin/customer/saveCustomer',
    method: 'post',
    data: data
  })
}

// 修改客户信息
export function updateCustomer(data) {
  return request({
    url: '/admin/customer/updateCustomer',
    method: 'post',
    data: data
  })
}

// 删除客户信息
export function delCustomer(customerId) {
  return request({
    url: '/admin/customer/deleteCustomer',
    method: 'post',
    data: { customerId }
  })
}

// 模糊查询所有业务员数据
export function querySalesManByName(data) {
  return request({
    url: `/admin/project/querySalesManByName?name=${data.name || ''}`,
    method: 'get'
  })
}
