import request from '@/utils/request'

// 查询主营类目列表
export function listCategory(data) {
  return request({
    url: '/baseConfig/category/query',
    method: 'post',
    data: data
  })
}

// 查询主营类目详情
export function getCategory(categoryId) {
  return request({
    url: '/baseConfig/category/info?categoryId=' + categoryId,
    method: 'get'
  })
}

// 新增主营类目
export function addCategory(data) {
  return request({
    url: '/baseConfig/category/save',
    method: 'post',
    data: data
  })
}

// 修改主营类目
export function updateCategory(data) {
  return request({
    url: '/baseConfig/category/update',
    method: 'post',
    data: data
  })
}

// 删除主营类目
export function delCategory(categoryId) {
  return request({
    url: '/baseConfig/category/delete',
    method: 'post',
    data: { categoryId }
  })
}

// 查询采购部人员信息
export function getBuyer() {
  return request({
    url: '/sys/user/queryBuyer',
    method: 'post',
    data: {}
  })
}

// 获取所有主营类目
export function getAllCategory() {
  return request({
    url: '/baseConfig/category/queryAll',
    method: 'get'
  })
}
