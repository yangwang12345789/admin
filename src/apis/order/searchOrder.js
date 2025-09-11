import request from '@/utils/request'

// 订单查询-列表查询
export function queryGoodsOrderList(data) {
  return request({
    url: '/admin/order/queryGoodsOrderList',
    method: 'post',
    data: data
  })
}

// 获取订单查询可导出字段
export function getOrderQueryCanExportFiled() {
  return request({
    url: '/admin/orderExport/getOrderQueryCanExportFiled',
    method: 'get'
  })
}
