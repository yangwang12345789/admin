import request from '@/utils/request'

// 防伪码列表操作-查看
export function listSecurityBus(data) {
  return request({
    url: '/admin/coffeeSecurityCode/querySecurityBusinessListByPage',
    method: 'post',
    data: data
  })
}
// 防伪码业务-生成防伪码
export function generateSecurityCode(data) {
  return request({
    url: '/admin/coffeeSecurityCode/generateSecurityCode',
    method: 'post',
    data: data
  })
}
//防伪码管理-查看-列表查询
export function listSecurityCode(data) {
  return request({
    url: '/admin/coffeeSecurityCode/querySecurityCodeListByPage',
    method: 'post',
    data: data
  })
}
// 防伪码列表操作-批量使用
export function batchUseSecurityCode(batchNo) {
  return request({
    url: '/admin/coffeeSecurityCode/batchUseSecurityCode',
    method: 'post',
    data: { batchNo }
  })
}
export const usedStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未使用',
    type: 'danger'
  },
  {
    value: 1,
    label: '已使用',
    type: 'success'
  }
]
export const usedStatusOptionsMapping = new Map(
  usedStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
