import request from '@/utils/request'

// 查询礼物支票列表
export function listCodeTemp(data) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/queryList',
    method: 'post',
    data: data
  })
}

// 查询礼物支票详细
export function getCodeTemp(codeTempId) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/queryInfo?codeTempId=' + codeTempId,
    method: 'get'
  })
}

// 新增礼物支票
export function addCodeTemp(data) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/save',
    method: 'post',
    data: data
  })
}

// 修改礼物支票
export function updateCodeTemp(data) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/update',
    method: 'post',
    data: data
  })
}

// 生成礼物支票code码
export function generateCodeTemp(data) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/generate',
    method: 'post',
    data: data
  })
}

// 礼物支票列表-修改有效日期
export function updateLimitTimeCodeTemp(data) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/updateLimitTime',
    method: 'post',
    data: data
  })
}

// 礼物支票管理-批量激活
export function codeTempBatchActive(codeTempId) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/batchActivate',
    method: 'post',
    data: { codeTempId }
  })
}

// 礼物支票管理-批量关闭
export function codeTempBatchDisActive(codeTempId) {
  return request({
    url: '/miniGiftCodeManager/codeTemp/disBatchActivate',
    method: 'post',
    data: { codeTempId }
  })
}

// 礼物支票列表-查看 （礼物支票code列表)
export function listCode(data) {
  return request({
    url: '/miniGiftCodeManager/code/queryList',
    method: 'post',
    data: data
  })
}

// 礼物支票code列表-批量激活
export function codeBatchActive(codeIdList) {
  return request({
    url: '/miniGiftCodeManager/code/batchActivate',
    method: 'post',
    data: { codeIdList }
  })
}

// 礼物支票code列表-批量关闭
export function codeDisBatchActive(codeIdList) {
  return request({
    url: '/miniGiftCodeManager/code/disBatchActivate',
    method: 'post',
    data: { codeIdList }
  })
}

// 礼物支票code列表-修改有效日期
export function codeUpdateLimitTime(data) {
  return request({
    url: '/miniGiftCodeManager/code/updateLimitTime',
    method: 'post',
    data: data
  })
}

export const activateStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未激活'
  },
  {
    value: 1,
    label: '已激活'
  }
]
export const activateStatusOptionsMapping = new Map(
  activateStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const useStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未使用'
  },
  {
    value: 1,
    label: '已使用'
  }
]
export const useStatusOptionsMapping = new Map(
  useStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
