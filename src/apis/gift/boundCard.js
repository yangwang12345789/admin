import request from '@/utils/request'

// 绑定礼券管理列表
export function listBoundCardData(data) {
  return request({
    url: '/admin/boxBinding/queryBoxBindingList',
    method: 'post',
    data: data
  })
}

// 绑定礼券查看合并记录
export function boundCardMergeLog(boxId) {
  return request({
    url: '/admin/boxBinding/queryBoxMergeLogList',
    method: 'post',
    data: { boxId }
  })
}
// 绑定礼券批量绑定
export function boundCardImport(data) {
  return request({
    url: '/admin/boxBinding/importBoxBindingData',
    method: 'post',
    data: data
  })
}
