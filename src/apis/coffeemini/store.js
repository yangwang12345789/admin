import request from '@/utils/request'

// 门店列表查询接口
export function queryMiniCoffeeStoreList(data) {
  return request({
    url: '/admin/coffeeMiniAttr/coffeeOfflineStore/queryCoffeeOfflineStoreList',
    method: 'post',
    data: data
  })
}

// 门店详情
export function queryMiniCoffeeStoreInfo(storeId) {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeOfflineStore/queryCoffeeOfflineStoreInfo?storeId=${storeId}`,
    method: 'get'
  })
}

// 门店保存
export function saveMiniCoffeeStore(data) {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeOfflineStore/saveCoffeeOfflineStore`,
    method: 'post',
    data: data
  })
}

// 门店修改
export function updateMiniCoffeeStore(data) {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeOfflineStore/updateCoffeeOfflineStore`,
    method: 'post',
    data: data
  })
}

//门店删除
export function deleteMiniCoffeeStore(data) {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeOfflineStore/deleteCoffeeOfflineStore`,
    method: 'post',
    data: data
  })
}

// 获取所有线下门店信息
export function queryAllCoffeeStoreList() {
  return request({
    url: `/admin/coffeeMiniAttr/coffeeOfflineStore/queryAllCoffeeStoreList`,
    method: 'get'
  })
}
