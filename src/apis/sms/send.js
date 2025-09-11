import request from '@/utils/request'

// 查询短信发送列表
export function listSmsLog(data) {
  return request({
    url: '/sys/querySysSmsLogList',
    method: 'post',
    data: data
  })
}

// 文件批量发送
export function importSendBatch(data) {
  return request({
    url: '/admin/sysSms/batchSms',
    method: 'post',
    data: data
  })
}

// 短信管理-单条发送
export function sendSms(data) {
  return request({
    url: '/admin/sysSms/sendSms',
    method: 'post',
    data: data
  })
}

// 查询短信发送详细
export function getSend(smsBatchId) {
  return request({
    url: '/sms/send/info?smsBatchId=' + smsBatchId,
    method: 'get'
  })
}

// 新增短信发送
export function addSend(data) {
  return request({
    url: '/sms/send/people/save',
    method: 'post',
    data: data
  })
}

// 修改短信发送
export function updateSend(data) {
  return request({
    url: '/sms/send/temp/update',
    method: 'post',
    data: data
  })
}

// 删除短信发送
export function delSend(batchNo) {
  return request({
    url: '/sms/send/delete',
    method: 'post',
    data: { batchNo }
  })
}

// 查询短信发送-查看成员列表
export function listSendPeople(data) {
  return request({
    url: '/sms/send/people/query',
    method: 'post',
    data: data
  })
}
