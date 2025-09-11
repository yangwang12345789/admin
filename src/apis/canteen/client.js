import request from '@/utils/request'

// 查询食堂列表
export function listCanteen(data) {
  return request({
    url: '/admin/canteen/queryCanteenList',
    method: 'post',
    data: data
  })
}

// 查询食堂详细
export function getCanteen(canteenId) {
  return request({
    url: `/admin/canteen/queryCanteenInfo?canteenId=${canteenId}`,
    method: 'get'
  })
}

// 新增食堂
export function addCanteen(data) {
  return request({
    url: '/admin/canteen/saveCanteen',
    method: 'post',
    data: data
  })
}

// 修改食堂
export function updateCanteen(data) {
  return request({
    url: '/admin/canteen/updateCanteen',
    method: 'post',
    data: data
  })
}

// 删除食堂
export function delCanteen(data) {
  return request({
    url: '/admin/canteen/delCanteen',
    method: 'post',
    data: data
  })
}

// 根据项目编码查询项目信息
export function getByProjectNo(data) {
  return request({
    url: '/admin/canteen/queryProjectInfoByProjectNo',
    method: 'post',
    data
  })
}
export const canteenTypeOptions = [
  { label: '全部', value: '' },
  { label: '通用礼券', value: 0, type: 'primary' },
  { label: '固定提领礼券', value: 1, type: 'danger' }
]

export const canteenTypeOptionsMapping = new Map(
  canteenTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
