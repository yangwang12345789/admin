import request from '@/utils/request'

// 查询退单列表
export function listChargeback(data) {
  return request({
    url: '/project/chargeback/query',
    method: 'post',
    data: data
  })
}

// 申请退单
export function applyChargeback(data) {
  return request({
    url: '/project/chargeback/apply',
    method: 'post',
    data: data
  })
}

// 查看退单详情
export function getChargebackInfo(chargebackId) {
  return request({
    url: '/project/chargeback/info?chargebackId=' + chargebackId,
    method: 'get'
  })
}

// 撤销退单
export function deleteChargeback(chargebackId) {
  return request({
    url: '/project/chargeback/delete',
    method: 'post',
    data: { chargebackId }
  })
}

// 退单
export function makeOutChargeback(chargebackId) {
  return request({
    url: '/project/chargeback/confirm',
    method: 'post',
    data: { chargebackId }
  })
}