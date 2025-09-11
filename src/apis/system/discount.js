import request from '@/utils/request'

// 系统全局数据列表
export function queryList() {
  return request({
    url: '/sys/querySysDataList',
    method: 'get'
  })
}

// 系统全局数据详情
export function querySysDateById(data) {
  return request({
    url: '/sys/querySysDateById',
    method: 'post',
    data
  })
}

// 修改系统全局数据
export function updateSysData(data) {
  return request({
    url: '/sys/updateSysData',
    method: 'post',
    data
  })
}
