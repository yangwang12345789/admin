import request from '@/utils/request'

// 线下采购订单-列表查询
export function listPrepayOrder(data) {
  return request({
    url: '/admin/offlineBusiness/prepayOrder/queryOfflinePrepayOrderList',
    method: 'post',
    data: data
  })
}

// 线下采购订单-详情查询
export function getPrepayOrderInfo(prepayOrderId) {
  return request({
    url: `/admin/offlineBusiness/prepayOrder/queryOfflinePrepayOrderInfoById?prepayOrderId=${prepayOrderId}`,
    method: 'get'
  })
}

// 项目管理-生成预付款申请单详情
export function getInfoByprepayOrderId(purchaseOrderId) {
  return request({
    url:
      '/admin/offlineBusiness/purchaseOrder/queryOfflinePurchaseOrderPrepayGoodsInfo?purchaseOrderId=' +
      purchaseOrderId,
    method: 'get'
  })
}

// 生成预付款订单-提交
export function savePrepayOrder(data) {
  return request({
    url: '/admin/offlineBusiness/prepayOrder/savePrepayOrder',
    method: 'post',
    data: data
  })
}

// 预付款订单-采购总监审核通过
export function opeAuditPass(data) {
  return request({
    url: '/admin/offlineBusiness/prepayOrder/dgmAuditPass',
    method: 'post',
    data: data
  })
}

// 预付款订单-采购总监审核驳回
export function opeAuditRefuse(data) {
  return request({
    url: '/admin/offlineBusiness/prepayOrder/dgmAuditRefuse',
    method: 'post',
    data: data
  })
}

// 预付款订-财务审核通过
export function finAuditPass(data) {
  return request({
    url: '/admin/offlineBusiness/prepayOrder/finAuditPass',
    method: 'post',
    data: data
  })
}

// 预付款订-财务审核驳回
export function finAuditRefuse(data) {
  return request({
    url: '/admin/offlineBusiness/prepayOrder/finAuditRefuse',
    method: 'post',
    data: data
  })
}

// 线下预付款单-重新申请详情
export function reapplyOfflinePrepayOrderInfoById(prepayOrderId) {
  return request({
    url: `/admin/offlineBusiness/prepayOrder/reapplyOfflinePrepayOrderInfoById?prepayOrderId=${prepayOrderId}`,
    method: 'get'
  })
}

// 线下预付款单-重新申请
export function updatePrepayOrder(data) {
  return request({
    url: `/admin/offlineBusiness/prepayOrder/updatePrepayOrder`,
    method: 'post',
    data: data
  })
}

export const prepayOrderStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '待采购总监审核', value: 1, name: 'waitOperateAuditNum', type: 'warning' },
  { label: '待财务审核', value: 3, name: 'waitFinAuditNum', type: 'warning' },
  { label: '审核通过', value: 5, name: 'auditPassNum', type: 'success' },
  { label: '审核未通过', value: 4, name: 'auditRefuseNum', type: 'danger' }
]

export const auditStatusOptions = [
  { label: '全部', value: '' },
  { label: '待提交', value: 0, type: 'warning' },
  { label: '待采购总监审核', value: 1, type: 'warning' },
  { label: '采购总监审核未通过', value: 2, type: 'danger' },
  { label: '待财务审核', value: 3, type: 'warning' },
  { label: '财务审核未通过', value: 4, type: 'danger' },
  { label: '审核通过', value: 5, type: 'success' }
]

export const auditStatusOptionsMapping = new Map(
  auditStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

// 按照supName整理商品
export const organizeBySupName = (data) => {
  const result = []

  // 遍历所有的商品
  data.forEach((scheme) => {
    const { supName } = scheme

    // 找到supName是否已存在于结果数组中
    let supGroup = result.find((item) => item.supName === supName)

    if (!supGroup) {
      // 如果没有找到，初始化一个新的supName分组
      supGroup = { supName, schemeNum: scheme.schemeNum, goodsList: [] }
      result.push(supGroup)
    }

    // 将商品加入对应supName的goodsList中
    supGroup.goodsList.push(scheme)
  })

  return result
}
