import request from '@/utils/request'

// 查询短信签名列表
export function listSign(data) {
  return request({
    url: '/admin/sysSms/querySysSmsSignList',
    method: 'post',
    data: data
  })
}

// 查询短信签名详细
export function getSign(signId) {
  return request({
    url: `/admin/sysSms/querySysSmsSignInfo?signId=${signId}`,
    method: 'get'
  })
}

// 新增短信签名
export function addSign(data) {
  return request({
    url: '/admin/sysSms/saveSmsSign',
    method: 'post',
    data: data
  })
}

// 修改短信签名
export function updateSign(data) {
  return request({
    url: '/admin/sysSms/updateSmsSign',
    method: 'post',
    data: data
  })
}

// 删除短信签名
export function delSign(signId) {
  return request({
    url: '/admin/sysSms/deleteSmsSign',
    method: 'post',
    data: { signId }
  })
}

// 获取所有签名
export function getAllSign(data) {
  return request({
    url: '/admin/sysSms/queryAllSysSmsSignList',
    method: 'post',
    data
  })
}
