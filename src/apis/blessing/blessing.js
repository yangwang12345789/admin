import request from '@/utils/request'

// 查询祝福码模板列表
export function listBlessingTemp(data) {
  return request({
    url: '/admin/blessingCode/temp/queryStkQrTempList',
    method: 'post',
    data: data
  })
}

// 查询祝福码模板详细
export function getBlessingTemp(tplId) {
  return request({
    url: `/admin/blessingCode/temp/queryStkQrTempInfo?tplId=${tplId}`,
    method: 'get'
  })
}

// 新增祝福码模板
export function addBlessingTemp(data) {
  return request({
    url: '/admin/blessingCode/temp/saveStkQrTemp',
    method: 'post',
    data: data
  })
}

// 修改祝福码模板
export function updateBlessingTemp(data) {
  return request({
    url: '/admin/blessingCode/temp/updateStkQrTemp',
    method: 'post',
    data: data
  })
}

// 生成祝福码
export function generateBlessingTemp(data) {
  return request({
    url: '/admin/blessingCode/temp/generate',
    method: 'post',
    data: data
  })
}

// 祝福码管理-批量激活祝福码
export function blessingTempBatchActive(tplId) {
  return request({
    url: '/admin/blessingCode/temp/batchActivate',
    method: 'post',
    data: { tplId }
  })
}

// 祝福码管理-批量关闭祝福码
export function blessingTempBatchDisActive(tplId) {
  return request({
    url: '/admin/blessingCode/temp/disBatchActivate',
    method: 'post',
    data: { tplId }
  })
}

// 查询祝福码列表
export function listBlessingCode(data) {
  return request({
    url: '/admin/blessingCode/code/queryList',
    method: 'post',
    data: data
  })
}

// 祝福码管理-查看-操作-激活
export function blessingCodeActive(data) {
  return request({
    url: '/admin/blessingCode/code/activate',
    method: 'post',
    data: data
  })
}

// 祝福码管理-查看-操作-关闭
export function blessingCodeDisActive(data) {
  return request({
    url: '/admin/blessingCode/code/disActivate',
    method: 'post',
    data: data
  })
}

export const tplTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '录音贴',
    type: 'success'
  },
  {
    value: 2,
    label: '祝福码',
    type: 'danger'
  }
]
export const tplTypeOptionsMapping = new Map(
  tplTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const qrStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    type: 'danger',
    label: '已关闭'
  },
  {
    value: 1,
    type: 'success',
    label: '已激活'
  }
]
export const qrStatusOptionsMapping = new Map(qrStatusOptions.map((item) => [+item.value, item]))

export const useStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    type: 'danger',
    label: '未使用'
  },
  {
    value: 1,
    type: 'success',
    label: '已使用'
  }
]
export const useStatusOptionsMapping = new Map(useStatusOptions.map((item) => [+item.value, item]))
