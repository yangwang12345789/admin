import request from '@/utils/request'

// 项目管理-预生成礼券申请详情
export function getProjectGenerateBoxInfo(projectId) {
  return request({
    url: '/project/queryProjectGenerateBoxInfo?projectId=' + projectId,
    method: 'get'
  })
}

// 项目管理-预生成礼券申请
export function saveGenerateBoxApply(projectId) {
  return request({
    url: '/project/generateBoxApply/save',
    method: 'post',
    data: { projectId }
  })
}

// 项目管理-预生成礼券申请列表查询
export function listGenerateBoxApply(data) {
  return request({
    url: '/project/generateBoxApply/queryList',
    method: 'post',
    data: data
  })
}

// 项目预生成礼券审核申请-详情查询
export function getGenerateBoxApply(recordId) {
  return request({
    url: '/project/generateBoxApply/queryInfo?recordId=' + recordId,
    method: 'get'
  })
}

// 项目预生成礼券审核申请-销售总监审核通过
export function boxApplySalesAuditPass(recordId) {
  return request({
    url: '/project/generateBoxApply/sales/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目预生成礼券审核申请-销售总监审核驳回
export function boxApplySalesAuditRefuse(data) {
  return request({
    url: '/project/generateBoxApply/sales/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目预生成礼券审核申请-采购审核通过
export function boxApplyOpeAuditPass(recordId) {
  return request({
    url: '/project/generateBoxApply/operation/auditPass',
    method: 'post',
    data: { recordId }
  })
}
// 项目预生成礼券审核申请-采购审核驳回
export function boxApplyOpeAuditRefuse(data) {
  return request({
    url: '/project/generateBoxApply/operation/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目预生成礼券审核申请-财务审核通过
export function boxApplyFinAuditPass(data) {
  return request({
    url: '/project/generateBoxApply/fin/auditPass',
    method: 'post',
    data: data
  })
}
// 项目预生成礼券审核申请-财务审核驳回
export function boxApplyFinAuditRefuse(data) {
  return request({
    url: '/project/generateBoxApply/fin/auditRefuse',
    method: 'post',
    data: data
  })
}

// 项目预生成礼券审核申请-生成礼券
export function generateGiftCard(data) {
  return request({
    url: '/project/generateBoxApply/generateGiftCard',
    method: 'post',
    data: data
  })
}
// 项目礼券生成礼券-生成操作
export function saveGiftCard(data) {
  return request({
    url: `/project/generateBoxApply/generateGiftCard`,
    method: 'post',
    data
  })
}

export const giftPreBuildStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '待销售总监审核', value: 1, name: 'waitSalesAuditNum' },
  { label: '待采购审核', value: 3, name: 'waitOperateAuditNum' },
  { label: '待财务审核', value: 5, name: 'waitFinAuditNum' },
  { label: '审核未通过', value: 1, name: 'auditRefuseNum' },
  { label: '审核通过', value: 7, name: 'auditPassNum' }
]

export const auditStatusOptions = [
  { label: '全部', value: '' },
  { label: '待销售总监审核', value: 1, type: 'warning' },
  { label: '销售总监审核未通过', value: 2, type: 'danger' },
  { label: '待采购总监审核', value: 3, type: 'warning' },
  { label: '采购总监审核未通过', value: 4, type: 'danger' },
  { label: '待财务审核', value: 5, type: 'warning' },
  { label: '财务审核未通过', value: 6, type: 'danger' },
  { label: '审核通过', value: 7, type: 'success' }
]

export const auditStatusOptionsMapping = new Map(
  auditStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const generateStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '待生成',
    type: 'danger'
  },
  {
    value: 2,
    label: '部分生成',
    type: 'warning'
  },
  {
    value: 3,
    label: '已生成',
    type: 'success'
  }
]
export const generateStatusOptionsMapping = new Map(
  generateStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
