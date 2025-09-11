import request from '@/utils/request'

// 查询用户列表
export function listUser(data) {
  return request({
    url: '/sys/user/queryUserList',
    method: 'post',
    data: data
  })
}

// 查询用户详细
export function getUser(userId) {
  return request({
    url: `/sys/user/queryUserInfo?userId=${userId}`,
    method: 'get'
  })
}

// 新增用户
export function addUser(data) {
  return request({
    url: '/sys/user/saveUser',
    method: 'post',
    data: data
  })
}

// 修改用户
export function updateUser(data) {
  return request({
    url: '/sys/user/updateUser',
    method: 'post',
    data: data
  })
}

// 删除用户
export function delUser(userIds) {
  const data = {
    userId: userIds
  }
  return request({
    url: '/sys/user/deleteUser',
    method: 'post',
    data: data
  })
}

export function getInfo() {
  return request({
    url: '/sys/user/queryCurrentLoginUserInfo',
    method: 'get'
  })
}

export const statusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '正常',
    type: 'success'
  },
  {
    value: 1,
    label: '禁用',
    type: 'info'
  }
]

export const statusOptionsMapping = new Map(
  statusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
