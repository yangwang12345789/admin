import request from '@/utils/request'

// 查询短信模板列表
export function listTemp(data) {
  return request({
    url: '/sms/temp/query',
    method: 'post',
    data: data
  })
}

// 查询短信模板详细
export function getTemp(tempId) {
  return request({
    url: '/sms/temp/info?tempId=' + tempId,
    method: 'get'
  })
}

// 新增短信模板
export function addTemp(data) {
  return request({
    url: '/sms/temp/save',
    method: 'post',
    data: data
  })
}

// 修改短信模板
export function updateTemp(data) {
  return request({
    url: '/sms/temp/update',
    method: 'post',
    data: data
  })
}

// 删除短信模板
export function delTemp(tempId) {
  return request({
    url: '/sms/temp/delete',
    method: 'post',
    data: { tempId }
  })
}

// 获取所有短信模板
export function getAllTemp(data) {
  return request({
    url: '/sms/temp/queryAll',
    method: 'post',
    data
  })
}
