import request from '@/utils/request'

// 样卡管理-列表查询
export function listGiftCardSample(data) {
  return request({
    url: '/admin/box/querySampleBoxList',
    method: 'post',
    data: data
  })
}

//样卡管理-新增
export function addGiftCardSample(data) {
  return request({
    url: '/admin/box/saveSampleBox',
    method: 'post',
    data: data
  })
}
