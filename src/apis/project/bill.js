import request from '@/utils/request'

// 查询项目发票列表
export function listBill(data) {
  return request({
    url: '/project/bill/query',
    method: 'post',
    data: data
  })
}

// 申请开票
export function applyBill(data) {
  return request({
    url: '/project/bill/apply',
    method: 'post',
    data: data
  })
}

// 查看发票详情
export function getBillInfo(billId) {
  return request({
    url: '/project/bill/info?billId=' + billId,
    method: 'get'
  })
}

// 撤销发票
export function deleteBill(billId) {
  return request({
    url: '/project/bill/delete',
    method: 'post',
    data: { billId }
  })
}

// 开票
export function makeOutBill(data) {
  return request({
    url: '/project/bill/makeOut',
    method: 'post',
    data: data
  })
}

// 查看项目
export function getProjectInfo(projectId) {
  return request({
    url: '/project/query?projectId=' + projectId,
    method: 'get'
  })
}
