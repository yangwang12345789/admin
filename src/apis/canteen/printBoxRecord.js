import request from '@/utils/request'

// 打印礼券记录列表查询
export function printBoxRecordList(data) {
  return request({
    url: '/admin/canteenBox/queryCanteenPrintBoxList',
    method: 'post',
    data: data
  })
}
