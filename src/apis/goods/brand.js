import request from '@/utils/request'

// 查询品牌列表
export function listBrand(data) {
  return request({
    url: '/admin/brand/queryBrandList',
    method: 'post',
    data: data
  })
}

// 查询品牌详细
export function getBrand(brandId) {
  return request({
    url: `/admin/brand/queryBrandInfo?brandId=${brandId}`,
    method: 'get'
  })
}

// 新增品牌
export function addBrand(data) {
  return request({
    url: '/admin/brand/save',
    method: 'post',
    data: data
  })
}

// 修改品牌
export function updateBrand(data) {
  return request({
    url: '/admin/brand/update',
    method: 'post',
    data: data
  })
}

// 删除品牌
export function delBrand(brandId) {
  const data = {
    brandId
  }
  return request({
    url: '/admin/brand/delete',
    method: 'post',
    data: data
  })
}