import request from '@/utils/request'

// 食堂换购礼券管理列表
export function listGiftCardRedeem(data) {
  return request({
    url: '/admin/canteenBox/queryCanteenBoxList',
    method: 'post',
    data: data
  })
}
// 食堂换购礼券-修改有效日期
export function batchUpdateBoxLimitByBoxIdList(data) {
  return request({
    url: '/admin/canteenBox/batchUpdateBoxLimitByBoxIdList',
    method: 'post',
    data: data
  })
}

// 批量激活礼券
export function batchActiveCard(boxIds) {
  const data = {
    boxIdList: boxIds
  }
  return request({
    url: '/admin/canteenBox/batchActiveBoxByBoxIdList',
    method: 'post',
    data: data
  })
}

// 批量关闭礼券
export function batchDisActiveCard(data) {
  return request({
    url: '/admin/canteenBox/batchDisActiveBoxByBoxIdList',
    method: 'post',
    data: data
  })
}

// 批量作废礼券
export function batchCanceled(data) {
  return request({
    url: '/admin/canteenBox/batchCanceledGiftCard',
    method: 'post',
    data: data
  })
}
export const boxStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    type: 'danger',
    label: '已关闭'
  },
  {
    value: 1,
    type: 'success',
    label: '已激活'
  },
  {
    value: 2,
    type: 'info',
    label: '已作废'
  }
]
export const boxStatusOptionsMapping = new Map(
  boxStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
