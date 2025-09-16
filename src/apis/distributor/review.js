import request from '@/utils/request'

//分销商商品审核-列表查询
export function queryDistributorGoodsAuditList(data) {
  return request({
    url: '/admin/distributorAuditGoods/queryDistributorGoodsAuditList',
    method: 'post',
    data
  })
}

//分销商商品审核列表状态数量
export function queryDistributorGoodsAuditStatusCount() {
  return request({
    url: '/admin/distributorAuditGoods/queryDistributorGoodsAuditStatusCount',
    method: 'get'
  })
}

// 用户量数据信息查询
export function queryDistributorGoodsAuditInfo(recordId) {
  return request({
    url: `/admin/distributorMall/mallGoodsAudit/queryDistributorGoodsAuditInfo?recordId=${recordId}`,
    method: 'get'
  })
}

// 分销商商品审核-销售审核通过
export function salesAuditPass(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/salesAuditPass',
    method: 'post',
    data
  })
}

// 分销商商品审核-销售审核驳回
export function salesAuditRefuse(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/salesAuditRefuse',
    method: 'post',
    data
  })
}

// 分销商商品审核-销售主管审核通过
export function salesLeaderAuditPass(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/salesLeaderAuditPass',
    method: 'post',
    data
  })
}

//分销商商品审核-销售主管审核驳回
export function salesLeaderAuditRefuse(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/salesLeaderAuditRefuse',
    method: 'post',
    data
  })
}

//分销商商品审核-财务审核通过
export function finAuditPass(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/finAuditPass',
    method: 'post',
    data
  })
}

//分销商商品审核 - 财务审核驳回
export function finAuditRefuse(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/finAuditRefuse',
    method: 'post',
    data
  })
}

//分销商商品审核-总经办审核通过
export function gmoAuditPass(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/gmoAuditPass',
    method: 'post',
    data
  })
}

//分销商商品审核-总经办审核驳回

export function gmoAuditRefuse(data) {
  return request({
    url: '/admin/distributorMall/mallGoodsAudit/gmoAuditRefuse',
    method: 'post',
    data
  })
}

// 分销商商品审核操作
export function batchAuditGoods(data) {
  return request({
    url: '/admin/distributorAuditGoods/batchAuditGoods',
    method: 'post',
    data
  })
}

//分销商商品审核-查看日志
export function queryAuditLogList(data) {
  return request({
    url: '/admin/distributorAuditGoods/queryAuditLogList',
    method: 'post',
    data
  })
}

// /审核状态 0-待销售审核 1-待销售主管审核 2-待财务审核 3-待总经办审核 4-审核通过 5-审核驳回
export const auditStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '待销售审核', value: 0, name: 'waitOperateAuditNum', type: 'warning' },
  { label: '待销售主管审核', value: 1, name: 'waitSalesAuditNum1', type: 'warning' },
  { label: '待财务审核', value: 2, name: 'waitSalesAuditNum2', type: 'warning' },
  { label: '待总经办审核', value: 3, name: 'waitSalesAuditNum3', type: 'warning' },
  { label: '审核通过', value: 4, name: 'auditPassNum', type: 'success' },
  { label: '审核驳回', value: 5, name: 'notAuditPassNum', type: 'danger' }
]
export const auditStatusOptionsMapping = new Map(
  auditStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const changeTypeOptions = [
  { label: '全部', value: '' },
  { label: '商品上架', value: 0, type: 'success' },
  { label: '商品价格变更', value: 1, type: 'danger' }
]
export const changeTypeOptionsMapping = new Map(
  changeTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
