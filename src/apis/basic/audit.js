import request from '@/utils/request'

// 查询
export function queryList(data) {
  return request({
    url: '/baseConfig/businessNode/queryList',
    method: 'post',
    data: data
  })
}

// 更新
export function updateAdudit(data) {
  return request({
    url: '/baseConfig/businessNode/update',
    method: 'post',
    data
  })
}

// 添加保存
export function saveAdudit(data) {
  return request({
    url: '/baseConfig/businessNode/save',
    method: 'post',
    data
  })
}

// 查询一条
export function getAduditDetail(nodeId) {
  return request({
    url: '/baseConfig/businessNode/queryInfo?nodeId=' + nodeId,
    method: 'GET'
  })
}

export function getDeptUsers() {
  return request({
    url: '/sys/queryDeptUserTree',
    method: 'GET'
  })
}

export const businessTypeOptions = [
  { label: '全部', value: '' },
  { label: '项目管理', value: 1, link: '/project/order' },
  { label: '项目商品变更记录', value: 2, link: '/project/changeGoods' },
  { label: '线下采购订单', value: 3, link: '/project/purchaseOrder' },
  { label: '线下预付款单', value: 4, link: '/project/prepayOrder' },
  { label: '线下发货订单', value: 5, link: '/project/deliveryOrder' },
  { label: '礼券快捷生成管理', value: 6, link: '/project/giftPreBuild' },
  { label: '商品变更申请记录', value: 7, link: '/goods/changeRecord' }
]

export const businessTypeOptionsMapping = new Map(
  businessTypeOptions.map((item) => [item.value, item])
)

export const sameGoodsStatusOptions = [
  { label: '全部', value: '' },
  { label: '无同产品', value: 0 },
  { label: '有低价同产品', value: 1 },
  { label: '有其他同产品', value: 2 }
]
