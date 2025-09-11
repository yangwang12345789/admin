import request from '@/utils/request'

// 查询食堂账户列表
export function listAccount(data) {
  return request({
    url: '/admin/canteen/account/queryCanteenAccountList',
    method: 'post',
    data: data
  })
}

// 查询食堂账户详细
export function getAccount(canteenAccountId) {
  return request({
    url: `/admin/canteen/account/queryCanteenAccountInfo?canteenAccountId=${canteenAccountId}`,
    method: 'get'
  })
}

// 新增食堂账户
export function addAccount(data) {
  return request({
    url: '/admin/canteen/account/saveCanteenAccount',
    method: 'post',
    data: data
  })
}

// 修改食堂账户
export function updateAccount(data) {
  return request({
    url: '/admin/canteen/account/updateCanteenAccount',
    method: 'post',
    data: data
  })
}

// 食堂名称模糊查询食堂信息
export function searchCanteenList(data) {
  return request({
    url: '/admin/canteen/queryCanteenListByName',
    method: 'post',
    data
  })
}

// 食堂账户充值
export function accountRecharge(data) {
  return request({
    url: '/admin/canteen/account/canteenAccountRecharge',
    method: 'post',
    data: data
  })
}

// 食堂账户扣款
export function accountDeduct(data) {
  return request({
    url: '/admin/canteen/account/canteenAccountDeductMoney',
    method: 'post',
    data: data
  })
}

// 食堂账户回款
export function receiveMoney(data) {
  return request({
    url: '/admin/canteen/account/receiveMoney',
    method: 'post',
    data: data
  })
}

// 食堂账户回款记录
export function queryCapitalRecordList(data) {
  return request({
    url: '/admin/canteen/queryCapitalRecordList',
    method: 'post',
    data: data
  })
}

export const accountStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '正常',
    type: 'success'
  },
  {
    value: 1,
    label: '禁用',
    type: 'danger'
  }
]
export const accountStatusOptionsMapping = new Map(
  accountStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const logRecordOptions = [
  { label: '全部', value: '' },
  { label: '充值', value: 1 },
  { label: '扣款', value: 2 },
  { label: '打卡扣除', value: 3 },
  { label: '回款', value: 4 },
  { label: '批量作废退款', value: 5 }
]

export const logRecordOptionsMapping = new Map(
  logRecordOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
