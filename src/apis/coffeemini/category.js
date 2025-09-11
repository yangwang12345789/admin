import request from '@/utils/request'

// 查询分类列表
export function listCategory(data) {
  return request({
    url: '/admin/coffeeMiniCategory/queryMiniCategoryList',
    method: 'post',
    data: data
  })
}

// 查询分类详细
export function getCategory(miniCid) {
  return request({
    url: `/admin/coffeeMiniCategory/queryMiniCategoryInfo?miniCid=${miniCid}`,
    method: 'get'
  })
}

// 新增分类
export function addCategory(data) {
  return request({
    url: '/admin/coffeeMiniCategory/saveMiniCategory',
    method: 'post',
    data: data
  })
}

// 修改分类
export function updateCategory(data) {
  return request({
    url: '/admin/coffeeMiniCategory/updateMiniCategory',
    method: 'post',
    data: data
  })
}

// 删除分类
export function delCategory(miniCid) {
  return request({
    url: '/admin/coffeeMiniCategory/deleteMiniCategory',
    method: 'post',
    data: { miniCid }
  })
}

// 更新排序
export function updateCategorySort(data) {
  return request({
    url: '/admin/coffeeMiniCategory/updateMiniCategorySort',
    method: 'post',
    data: data
  })
}

// 商品分类-查询所有一级分类
export function getFirstList() {
  return request({
    url: '/admin/coffeeMiniCategory/queryFirstCategoryList',
    method: 'get'
  })
}

// 查询分类详细
export function getChildrenList(parentId) {
  return request({
    url: `/admin/coffeeMiniCategory/queryChildrenCategoryList?parentId=${parentId}`,
    method: 'get'
  })
}

// 商品分类-树状查询所有分类
export function getTreeCategoryList() {
  return request({
    url: '/admin/coffeeMiniCategory/treeQueryCategoryList',
    method: 'get'
  })
}
