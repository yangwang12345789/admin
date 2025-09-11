import request from '@/utils/request'

// 线下采购订单-列表查询
export function listPurchaseOrder(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/queryOfflinePurchaseOrderList',
    method: 'post',
    data: data
  })
}

// 项目管理-生成采购订单详情
export function getInfoByProjectId(projectId) {
  return request({
    url: `/admin/offlineBusiness/purchaseOrder/queryGenerateOfflinePurchaseOrder?projectId=${projectId}`,
    method: 'get'
  })
}

// 线下采购订单-详情查询
export function getPurchaseOrder(purchaseOrderId) {
  return request({
    url: `/admin/offlineBusiness/purchaseOrder/queryOfflinePurchaseOrderInfo?purchaseOrderId=${purchaseOrderId}`,
    method: 'get'
  })
}

//线下采购订单-创建采购订单
export function savePurchaseOrder(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/savePurchaseOrder',
    method: 'post',
    data: data
  })
}

//线下采购订单-修改采购订单
export function updatePurchaseOrder(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/updatePurchaseOrder',
    method: 'post',
    data: data
  })
}

// 线下采购订单-采购审核通过
export function dgmAuditPass(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/dgmAuditPass',
    method: 'post',
    data: data
  })
}

// 线下采购订单-采购审核驳回
export function dgmAuditRefuse(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/dgmAuditRefuse',
    method: 'post',
    data: data
  })
}
// 地址文件上传
export function addressFileUpload(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/addressFileUpload',
    method: 'post',
    data: data
  })
}
// 线下采购订单-修改地址
export function updateAddressInfo(data) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/updateAddressInfo',
    method: 'post',
    data: data
  })
}

// 线下采购订单-生成发货订单
export function generateDeliveryOrder(purchaseOrderId) {
  return request({
    url: '/admin/offlineBusiness/purchaseOrder/generateDeliveryOrder',
    method: 'post',
    data: { purchaseOrderId }
  })
}

export const purchaseOrderStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '待提交', value: 0, name: 'waitCommitNum', type: 'warning' },
  { label: '待采购总监审核', value: 1, name: 'waitDMOAuditNum', type: 'warning' },
  // { label: '待财务审核', value: 2, name: 'waitFINAuditNum', type: 'primary' },
  // { label: '待总经办审核', value: 3, name: 'waitGMOAuditNum', type: 'primary' },
  { label: '审核通过', value: 4, name: 'auditPassNum', type: 'success' }
]

export const purchaseOrderStatusOptionsMapping = new Map(
  purchaseOrderStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const orderTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '线下集采',
    type: 'warning'
  },
  {
    value: 2,
    label: '线下代发',
    type: 'success'
  }
]
export const orderTypeOptionsMapping = new Map(
  orderTypeOptions.filter((item) => item.value).map((item) => [item.value, item])
)
// 发货订单生成状态数据字典
export const generateStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未生成',
    type: 'danger'
  },
  {
    value: 1,
    label: '已生成',
    type: 'success'
  }
]
export const generateStatusOptionsMapping = new Map(
  generateStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
// 采购订单生成来源数据字典
export const orderSourceOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '项目生成',
    type: 'warning'
  },
  {
    value: 2,
    label: '直接生成',
    type: 'success'
  }
]
export const orderSourceOptionsMapping = new Map(
  orderSourceOptions.filter((item) => item.value).map((item) => [item.value, item])
)
