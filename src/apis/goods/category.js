import request from '@/utils/request'

// 查询分类列表
export function listCategory(data) {
  return request({
    url: '/admin/category/queryCategoryList',
    method: 'post',
    data: data
  })
}

// 查询分类详细
export function getCategory(cid) {
  return request({
    url: `/admin/category/queryCategoryInfo?cid=${cid}`,
    method: 'get'
  })
}

// 新增分类
export function addCategory(data) {
  return request({
    url: '/admin/category/save',
    method: 'post',
    data: data
  })
}

// 修改分类
export function updateCategory(data) {
  return request({
    url: '/admin/category/update',
    method: 'post',
    data: data
  })
}

// 删除分类
export function delCategory(cid) {
  const data = {
    cid
  }
  return request({
    url: '/admin/category/delete',
    method: 'post',
    data: data
  })
}

// 更新排序
export function updateCategorySort(data) {
  return request({
    url: '/admin/category/updateCategorySort',
    method: 'post',
    data: data
  })
}