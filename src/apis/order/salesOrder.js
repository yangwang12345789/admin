import request from '@/utils/request'

//列表查询
export function salesAfterSalesList(data) {
  return request({
    url: '/admin/daKaOrderLogisticsPush/salesAfterSalesList',
    method: 'post',
    data: data
  })
}

export function getRemarkList(data) {
  return request({
    url: '/admin/daKaOrderLogisticsPush/getRemarkList',
    method: 'post',
    data: data
  })
}
