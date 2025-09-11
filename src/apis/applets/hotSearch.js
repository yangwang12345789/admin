import request from '@/utils/request'

// 热门标签-列表
export function listHotSearch(data) {
  return request({
    url: '/miniManager/hotLabel/queryList',
    method: 'post',
    data: data
  })
}

// 热门标签-详情
export function getHotSearch(labelId) {
  return request({
    url: '/miniManager/hotLabel/info?labelId=' + labelId,
    method: 'get'
  })
}

// 热门标签-保存
export function addHotSearch(data) {
  return request({
    url: '/miniManager/hotLabel/save',
    method: 'post',
    data: data
  })
}

// 热门标签-修改
export function updateHotSearch(data) {
  return request({
    url: '/miniManager/hotLabel/update',
    method: 'post',
    data: data
  })
}

// 热门标签-删除
export function delHotSearch(labelId) {
  return request({
    url: '/miniManager/hotLabel/delete',
    method: 'post',
    data: { labelId }
  })
}

// 热门标签-修改排序号
export function updateSortHotSearch(data) {
  return request({
    url: '/miniManager/hotLabel/updateSort',
    method: 'post',
    data: data
  })
}
