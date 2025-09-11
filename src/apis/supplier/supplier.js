import request from '@/utils/request'

// 查询供应商列表
export function listSupplier(data) {
  return request({
    url: '/admin/supplier/querySupplierList',
    method: 'post',
    data: data
  })
}

// 查询供应商详细
export function getSupplier(supId) {
  return request({
    url: `admin/supplier/querySupplierInfo?supId=${supId}`,
    method: 'get'
  })
}

// 新增供应商
export function addSupplier(data) {
  return request({
    url: '/admin/supplier/saveSupplierInfo',
    method: 'post',
    data: data
  })
}

// 修改供应商
export function updateSupplier(data) {
  return request({
    url: '/admin/supplier/updateSupplierInfo',
    method: 'post',
    data: data
  })
}

// 供应商采购审核通过
export function auditPassSupplier(data) {
  return request({
    url: '/admin/supplier/audit/purchaseAuditPass',
    method: 'post',
    data: data
  })
}

// 供应商采购审核驳回
export function auditRefuseSupplier(data) {
  return request({
    url: '/admin/supplier/audit/purchaseAuditRefuse',
    method: 'post',
    data: data
  })
}

// 供应商采购总监审核通过
export function directorAuditPass(data) {
  return request({
    url: '/admin/supplier/audit/purchaseDirectorAuditPass',
    method: 'post',
    data: data
  })
}

// 供应商采购总监审核驳回
export function directorAuditRefuse(data) {
  return request({
    url: '/admin/supplier/audit/purchaseDirectorAuditRefuse',
    method: 'post',
    data: data
  })
}

// 供应商管理-批量修改账期天数
export function batchUpdatePaymentDay(data) {
  return request({
    url: '/admin/supplier/batchUpdatePaymentDay',
    method: 'post',
    data: data
  })
}

// 查询采购部人员信息接口
export function getCgUser() {
  return request({
    url: '/admin/supplier/queryAllBuyer',
    method: 'get'
  })
}

// 供应商管理-账号信息详情
export function getSupplierUser(supId) {
  return request({
    url: `admin/supplier/querySupplierAccountInfo?supId=${supId}`,
    method: 'get'
  })
}

// 供应商查看日志
export function querySupLogList(data) {
  return request({
    url: '/admin/supplier/querySupLogList',
    method: 'post',
    data: data
  })
}

// 修改供应商账号信息
export function updateSupplierUser(data) {
  return request({
    url: '/admin/supplier/updateSupplierAccountInfo',
    method: 'post',
    data: data
  })
}
export const statusOptions = [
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
    type: 'info'
  }
]

export const statusOptionsMapping = new Map(
  statusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const isCooperationOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '有合作',
    type: 'success'
  },
  {
    value: 1,
    label: '无合作',
    type: 'danger'
  }
]

export const isCooperationOptionsMapping = new Map(
  isCooperationOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
