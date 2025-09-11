import request from '@/utils/request'

//列表查询
export function listWaitReceiveOrder(data) {
  return request({
    url: '/admin/daKaOrderLogisticsPush/queryOrderPushDakaList',
    method: 'post',
    data: data
  })
}
