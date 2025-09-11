import request from '@/utils/request'

// 用户列表
export function queryMiniCoffeeUserList(data) {
  return request({
    url: '/admin/coffeeMiniAttr/coffeeUser/queryCoffeeMiniUserList',
    method: 'post',
    data: data
  })
}

// 用户详情查询
export function queryMiniCoffeeUserInfo(coffeeUserId) {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeUser/queryCoffeeUserInfo?coffeeUserId=${coffeeUserId}`,
    method: 'get'
  })
}

//用户列表-门店权限配置
export function updateCoffeeUserTypeAndStoreAuth(data) {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeUser/updateCoffeeUserTypeAndStoreAuth`,
    method: 'post',
    data: data
  })
}

export const coffeeUserTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '普通用户'
  },
  {
    value: 1,
    label: '门店管理员'
  }
]
export const coffeeUserTypeOptionsMapping = new Map(
  coffeeUserTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
