import request from '@/utils/request'

// 未关联礼券管理-列表查询
export function listUnRelevanceData(data) {
  return request({
    url: '/admin/boxUnRelevance/queryBoxUnRelevanceList',
    method: 'post',
    data: data
  })
}

// 未关联礼券管理-关联模板
export function unRelevanceReleTemp(data) {
  return request({
    url: `/admin/boxUnRelevance/boxRelevanceTemp`,
    method: 'post',
    data: data
  })
}

// 未关联礼券管理 新增
export function addUnRelevanceBox(data) {
  return request({
    url: '/admin/boxUnRelevance/generateUnRelevanceBox',
    method: 'post',
    data: data
  })
}

// 未关联礼券管理-模板名称模糊搜索
export function unRelevanceByName(data) {
  return request({
    url: '/admin/box/boxTemp/queryBoxTempByName',
    method: 'post',
    data: data
  })
}
