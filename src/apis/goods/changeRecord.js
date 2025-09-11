import request from '@/utils/request'

// 商品变更申请记录列表
export function listChangeGoodsRecord(data) {
  return request({
    url: '/admin/goods/goodsChange/queryGoodsChangeRecordList',
    method: 'post',
    data: data
  })
}

// 商品变更详情
export function getGoodsInfoByRecord(id) {
  return request({
    url: `/admin/goods/goodsChange/queryGoodsChangeRecordInfo?id=${id}`,
    method: 'get'
  })
}

// 商品变更申请 -商品审核
export function initialAuditPass(data) {
  return request({
    url: '/admin/goods/goodsChange/initialAuditPass',
    method: 'post',
    data
  })
}

// 商品变更申请 -商品复核
export function recheckAuditPass(data) {
  return request({
    url: '/admin/goods/goodsChange/recheckAuditPass',
    method: 'post',
    data
  })
}

// 商品变更申请 -审核驳回
export function auditRefuse(data) {
  return request({
    url: '/admin/goods/goodsChange/auditRefuse',
    method: 'post',
    data: data
  })
}
// 0-商品信息变更 1-商品价格变更 2-商品信息价格变更 3-商品下架申请
export const changeTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '商品信息变更'
  },
  {
    value: 1,
    label: '商品价格变更'
  },
  {
    value: 2,
    label: '商品信息价格变更'
  },
  {
    value: 3,
    label: '商品下架申请'
  }
]
export const changeTypeOptionsMapping = new Map(
  changeTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
//  0 -自动审核通过 1- 待审核 2-待复核 3-审核通过
export const changeGoodsStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '自动审核通过', value: 0, name: 'normalNum', type: 'success' },
  { label: '待审核', value: 1, name: 'waitOperateAuditNum', type: 'warning' },
  { label: '待复核', value: 2, name: 'waitSalesAuditNum', type: 'warning' },
  { label: '审核通过', value: 3, name: 'auditPassNum', type: 'success' }
]
export const changeGoodsStatusOptionsMapping = new Map(
  changeGoodsStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
