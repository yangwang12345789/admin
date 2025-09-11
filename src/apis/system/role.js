import request from '@/utils/request'

// 查询角色列表
export function listRole(data) {
  return request({
    url: '/sys/role/queryRoleList',
    method: 'post',
    data: data
  })
}

// 查询角色详细
export function getRole(roleId) {
  return request({
    url: `/sys/role/queryRoleInfo?roleId=${roleId}`,
    method: 'get'
  })
}

// 新增角色
export function addRole(data) {
  return request({
    url: '/sys/role/saveRole',
    method: 'post',
    data: data
  })
}

// 修改角色
export function updateRole(data) {
  return request({
    url: '/sys/role/updateRole',
    method: 'post',
    data: data
  })
}

// 删除角色
export function delRole(roleIds) {
  const data = {
    roleId:roleIds
  }
  return request({
    url: '/sys/role/deleteRole',
    method: 'post',
    data: data
  })
}

// 查询所有角色
export function getRoleAll() {
  return request({
    url: '/sys/role/queryAllRole',
    method: 'get'
  })
}
