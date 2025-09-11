import request from '@/utils/request'

// 列表
export function queryCoffeeAuthList(data) {
  return request({
    url: '/admin/coffeeAuth/queryCoffeeAuthList',
    method: 'post',
    data: data
  })
}

// 详情
export function queryCoffeeAuthInfo(id) {
  return request({
    url: `/admin/coffeeAuth/queryCoffeeAuthInfo?authId=${id}`,
    method: 'get'
  })
}

// 新增
export function insertCoffeeAuth(data) {
  return request({
    url: '/admin/coffeeAuth/saveCoffeeAuth',
    method: 'post',
    data: data
  })
}
// 修改
export function updateCoffeeAuth(data) {
  return request({
    url: `/admin/coffeeAuth/updateCoffeeAuth`,
    method: 'post',
    data: data
  })
}
