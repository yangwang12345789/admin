import request from '@/utils/request'

// 查询部门列表
export function listDept(data) {
  return request({
    url: '/sys/dept/queryDeptList',
    method: 'post',
    data: data
  })
}

// 部门详情查询
export function getDept(deptId) {
  return request({
    url: `/sys/dept/queryDeptInfo?deptId=${deptId}`,
    method: 'get'
  })
}

// 新增部门
export function addDept(data) {
  return request({
    url: '/sys/dept/saveDept',
    method: 'post',
    data: data
  })
}

// 修改部门
export function updateDept(data) {
  return request({
    url: '/sys/dept/updateDept',
    method: 'post',
    data: data
  })
}

// 删除部门
export function delDept(deptId) {
  const data = {
    deptId
  }
  return request({
    url: '/sys/dept/deleteDept',
    method: 'post',
    data: data
  })
}

// 查询所有部门
export function getDeptAll() {
  return request({
    url: '/sys/dept/queryAllDeptList',
    method: 'get'
  })
}
