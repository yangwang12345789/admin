import request from '@/utils/request'

// 查询充值卡模板列表
export function listRecharge(data) {
  return request({
    url: '/recharge/rechargeTemp/queryList',
    method: 'post',
    data: data
  })
}

// 查询充值卡模板详细
export function getRecharge(rechargeTempId) {
  return request({
    url: '/recharge/rechargeTemp/queryInfo?rechargeTempId=' + rechargeTempId,
    method: 'get'
  })
}

// 新增充值卡模板
export function addRecharge(data) {
  return request({
    url: '/recharge/rechargeTemp/save',
    method: 'post',
    data: data
  })
}

// 修改充值卡模板
export function updateRecharge(data) {
  return request({
    url: '/recharge/rechargeTemp/update',
    method: 'post',
    data: data
  })
}

// 删除充值卡模板
export function delRecharge(rechargeTempId) {
  return request({
    url: '/recharge/rechargeTemp/delete',
    method: 'post',
    data: { rechargeTempId }
  })
}

// 充值卡模板-批量激活
export function rechargeBatchActive(data) {
  return request({
    url: '/recharge/rechargeTemp/batchActive',
    method: 'post',
    data: data
  })
}

// 充值卡模板-批量关闭
export function rechargeBatchDisActive(data) {
  return request({
    url: '/recharge/rechargeTemp/batchDisActive',
    method: 'post',
    data: data
  })
}

// 修改日期
export function editRechargeDate(data) {
  return request({
    url: '/recharge/rechargeTemp/batchLimit',
    method: 'post',
    data: data
  })
}

// 充值卡模板-充值卡生成
export function generateRecharge(data) {
  return request({
    url: '/recharge/rechargeCard/generate',
    method: 'post',
    data: data
  })
}

// 查询充值卡-列表
export function listRechargeCard(data) {
  return request({
    url: '/recharge/rechargeCard/queryList',
    method: 'post',
    data: data
  })
}

// 充值卡-批量激活
export function batchActiveRechargeCard(rechargeCardIdList) {
  return request({
    url: '/recharge/rechargeCard/batchActive',
    method: 'post',
    data: { rechargeCardIdList }
  })
}

// 充值卡-批量关闭
export function batchDisActiveRechargeCard(data) {
  return request({
    url: '/recharge/rechargeCard/batchDisActive',
    method: 'post',
    data: data
  })
}

// 充值卡-修改有效期
export function editDateCard(data) {
  return request({
    url: '/recharge/rechargeCard/batchLimit',
    method: 'post',
    data: data
  })
}
export const cardStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '已关闭'
  },
  {
    value: 1,
    label: '已激活/未使用'
  },
  {
    value: 2,
    label: '已使用'
  }
]
export const cardStatusOptionsMapping = new Map(
  cardStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
