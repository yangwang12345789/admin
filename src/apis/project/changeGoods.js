import request from '@/utils/request'

// 项目商品变更申请记录-列表查询
export function listGoodsChange(data) {
  return request({
    url: '/project/queryProjectNeedGoodsChangeList',
    method: 'post',
    data: data
  })
}

// 查看项目
export function getGoodsInfoByRecord(recordId) {
  return request({
    url: '/project/queryProjectNeedGoodsChangeInfoByRecordId?recordId=' + recordId,
    method: 'get'
  })
}

// 项目商品变更记录-修改
export function updateProjectNeedChangeRecord(data) {
  return request({
    url: '/project/updateProjectNeedChangeRecord',
    method: 'post',
    data: data
  })
}

// 项目商品变更记录-采购总监审核通过
export function goodsOpeAuditPass(recordId) {
  return request({
    url: '/project/projectNeedGoods/operation/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目商品变更记录-采购总监审核驳回
export function goodsOpeAuditRefuse(data) {
  return request({
    url: '/project/projectNeedGoods/operation/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目商品变更记录-销售审核通过
export function goodsSalesmanAuditPass(recordId) {
  return request({
    url: '/project/projectNeedGoods/salesman/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目商品变更记录-销售审核驳回
export function goodsSalesmanAuditRefuse(data) {
  return request({
    url: '/project/projectNeedGoods/salesman/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目商品变更记录-销售总监审核通过
export function goodsSalesAuditPass(recordId) {
  return request({
    url: '/project/projectNeedGoods/sales/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目商品变更记录-销售总监审核驳回
export function goodsSalesAuditRefuse(data) {
  return request({
    url: '/project/projectNeedGoods/sales/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目商品变更记录-财务审核通过
export function goodsFinAuditPass(recordId) {
  return request({
    url: '/project/projectNeedGoods/fin/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目商品变更记录-财务审核驳回
export function goodsFinAuditRefuse(data) {
  return request({
    url: '/project/projectNeedGoods/fin/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目商品变更记录-总经办审核通过
export function goodsGmoAuditPass(recordId) {
  return request({
    url: '/project/projectNeedGoods/gmo/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目商品变更记录-总经办审核驳回
export function goodsGmoAuditRefuse(data) {
  return request({
    url: '/project/projectNeedGoods/gmo/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目商品变更记录-撤销
export function projectNeedGoodsChangeBackOut(recordId) {
  return request({
    url: '/project/projectNeedGoodsChangeBackOut',
    method: 'post',
    data: { recordId }
  })
}

// 项目详情-项目商品变更历史记录
export function getGoodsRecordList(data) {
  return request({
    url: '/project/queryProjectNeedGoodsChangeRecordListByProjectId',
    method: 'post',
    data: data
  })
}

export const projectsStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '待提交', value: '10', name: 'waitSubmitNum' },
  { label: '待采购总监审核', value: '1', name: 'waitOperateAuditNum' },
  { label: '待销售审核', value: '3', name: 'waitGmoAuditNum' },
  { label: '待销售总监审核', value: '5', name: 'waitSalesmanAuditNum' },
  { label: '待财务审核', value: '7', name: 'waitSalesAuditNum' },
  { label: '待总经办审核', value: '7', name: 'waitFinAuditNum' },
  { label: '审核未通过', value: '1', name: 'waitGmoAuditNum' },
  { label: '审核通过', value: '9', name: 'auditRefuseNum' },
  { label: '无需审核', value: '0', name: 'auditPassNum' }
]

export const auditStatusOptions = [
  { label: '无需审核', value: 0 },
  { label: '待提交', value: 10, type: 'warning' },
  { label: '待采购总监审核', value: 1, type: 'warning' },
  { label: '采购总监审核驳回', value: 2, type: 'danger' },
  { label: '待销售审核', value: 3, type: 'warning' },
  { label: '销售审核驳回', value: 4, type: 'danger' },
  { label: '待销售总监审核', value: 5, type: 'warning' },
  { label: '销售总监审核驳回', value: 6, type: 'danger' },
  { label: '待财务审核', value: 7, type: 'warning' },
  { label: '财务审核驳回', value: 8, type: 'danger' },
  { label: '待总经办审核', value: 11, type: 'warning' },
  { label: '总经办审核驳回', value: 12, type: 'danger' },
  { label: '审核通过', value: 9, type: 'success' }
]

export const auditStatusOptionsMapping = new Map(
  auditStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
