import request from '@/utils/request'

// 查询系统日志列表
export function listLog(data) {
  return request({
    url: '/sys/log/queryAdminLogList',
    method: 'post',
    data: data
  })
}

// 查询中台日志列表
export function listCenterLog(data) {
  return request({
    url: '/sys/log/queryCenterLogList',
    method: 'post',
    data: data
  })
}
