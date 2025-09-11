import request from '@/utils/request'

// 国家-列表
export function listCountry(data) {
  return request({
    url: '/miniManager/country/queryList',
    method: 'post',
    data: data
  })
}

// 国家-详情
export function getCountry(countryId) {
  return request({
    url: '/miniManager/country/info?countryId=' + countryId,
    method: 'get'
  })
}

// 国家-保存
export function addCountry(data) {
  return request({
    url: '/miniManager/country/save',
    method: 'post',
    data: data
  })
}

// 国家-修改
export function updateCountry(data) {
  return request({
    url: '/miniManager/country/update',
    method: 'post',
    data: data
  })
}

// 国家-删除
export function delCountry(countryId) {
  return request({
    url: '/miniManager/country/delete',
    method: 'post',
    data: { countryId }
  })
}

// 国家-修改排序号
export function updateSortCountry(data) {
  return request({
    url: '/miniManager/country/updateSort',
    method: 'post',
    data: data
  })
}

// 国家-国家名称模糊搜索
export function searchCountryByName(zhCountryName) {
  return request({
    url: '/miniManager/country/queryByName',
    method: 'post',
    data: { zhCountryName }
  })
}

// 国家-国家名称模糊搜索2
export function searchCountryByName2(data) {
  return request({
    url: '/miniManager/country/queryByName',
    method: 'post',
    data: data
  })
}
