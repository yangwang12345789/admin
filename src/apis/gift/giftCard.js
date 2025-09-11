import request from '@/utils/request'

// 查询礼券模板列表
export function listGiftCard(data) {
  return request({
    url: '/admin/box/boxTemp/queryBoxTempList',
    method: 'post',
    data: data
  })
}

// 查询礼券模板详细
export function getGiftCard(boxTempId) {
  return request({
    url: `/admin/box/boxTemp/queryBoxTempInfo?boxTempId=${boxTempId}`,
    method: 'get'
  })
}

// 新增礼券模板
export function addGiftCard(data) {
  return request({
    url: '/admin/box/boxTemp/saveBoxTemp',
    method: 'post',
    data: data
  })
}

// 修改礼券模板
export function updateGiftCard(data) {
  return request({
    url: '/admin/box/boxTemp/updateBoxTemp',
    method: 'post',
    data: data
  })
}

// 删除礼券
export function delCardTemp(boxTempId) {
  const data = {
    boxTempId
  }
  return request({
    url: '/admin/box/boxTemp/deleteBoxTemp',
    method: 'post',
    data: data
  })
}

// 生成礼券
export function generateGiftCard(data) {
  return request({
    url: '/admin/box/boxTemp/generateBox',
    method: 'post',
    data: data
  })
}

// 修改有效期
export function batchUpdateBoxLimitByBoxIdList(data) {
  return request({
    url: '/admin/box/boxTemp/batchUpdateBoxLimitByTemp',
    method: 'post',
    data: data
  })
}

// 修改有效日期
export function editCardTempDate(data) {
  return request({
    url: '/admin/box/boxCard/batchUpdateBoxLimitByBoxIdList',
    method: 'post',
    data: data
  })
}

// 礼券管理-批量激活礼券
export function giftCardBatchActive(data) {
  return request({
    url: '/admin/box/boxTemp/batchActiveBoxByBoxTemp',
    method: 'post',
    data: data
  })
}

// 礼券管理-批量关闭礼券
export function giftCardBatchDisActive(data) {
  return request({
    url: '/admin/box/boxTemp/batchDisActiveBoxByBoxTemp',
    method: 'post',
    data: data
  })
}

// 礼券管理-礼券延期记录
export function queryBoxLimitLogList(data) {
  return request({
    url: '/admin/box/boxTemp/queryBoxLimitLogList',
    method: 'post',
    data: data
  })
}

// 查询商城接口（模糊查询）
export function listMall(data) {
  return request({
    url: '/admin/box/queryMallListByName',
    method: 'post',
    data: data
  })
}

// 查询礼券列表
export function listCard(data) {
  return request({
    url: '/admin/box/boxCard/queryBoxList',
    method: 'post',
    data: data
  })
}

// 批量激活礼券
export function batchActiveCard(boxIds) {
  const data = {
    boxIdList: boxIds
  }
  return request({
    url: '/admin/box/boxCard/batchActiveBoxByBoxIdList',
    method: 'post',
    data: data
  })
}

// 批量关闭礼券
export function batchDisActiveCard(data) {
  return request({
    url: '/admin/box/boxCard/batchDisActiveBoxByBoxIdList',
    method: 'post',
    data: data
  })
}

// 批量作废礼券
export function batchCanceled(data) {
  return request({
    url: '/admin/box/boxCard/batchCanceledGiftCard',
    method: 'post',
    data: data
  })
}

// 礼券管理-查看-变更模板
export function batchUpdateBoxTemp(data) {
  return request({
    url: '/admin/box/boxCard/batchUpdateBoxTemp',
    method: 'post',
    data: data
  })
}

// 礼券管理-登记信息管理-查看属性
export function queryRegistrationJSon(data) {
  return request({
    url: '/admin/box/queryRegistrationJSon',
    method: 'post',
    data: data
  })
}

// 礼券管理-登记信息管理-初始化数据列表
export function queryRegistrationInitList(data) {
  return request({
    url: '/admin/box/queryRegistrationInitList',
    method: 'post',
    data: data
  })
}

// 礼券管理-登记信息管理-初始化数据详情
export function queryRegistartionInit(data) {
  return request({
    url: '/admin/box/queryRegistartionInit',
    method: 'post',
    data: data
  })
}

// 礼券管理-登记信息管理-保存初始化数据
export function saveRegistartionInit(data) {
  return request({
    url: '/admin/box/saveRegistartionInit',
    method: 'post',
    data: data
  })
}

// 礼券管理-登记信息管理-修改初始化数据
export function updateRegistartionInit(data) {
  return request({
    url: '/admin/box/updateRegistartionInit',
    method: 'post',
    data: data
  })
}

// 礼券管理-查看日志
export function queryBoxTempLog(data) {
  return request({
    url: '/admin/box/queryBoxTempLog',
    method: 'post',
    data: data
  })
}

// 礼券管理-查看礼券-查看日志
export function queryBoxLog(data) {
  return request({
    url: '/admin/box/queryBoxLog',
    method: 'post',
    data: data
  })
}

// 礼券模糊搜索   post 请求参数   boxShowName
export function queryAllBoxTempByName(data) {
  return request({
    url: '/admin/box/boxTemp/queryAllBoxTempByName ',
    method: 'post',
    data: data
  })
}

export const boxStatusOptions = [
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
  },
  {
    value: 2,
    type: 'info',
    label: '已作废'
  }
]
export const boxStatusOptionsMapping = new Map(
  boxStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
// 使用状态数据字典
export const usedStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    type: 'danger',
    label: '未使用'
  },
  {
    value: 2,
    type: 'success',
    label: '已使用'
  },
  {
    value: 3,
    type: 'warning',
    label: '部分使用'
  }
]
export const usedStatusOptionsMapping = new Map(
  usedStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
// 礼券来源数据字典
export const boxFromOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '后台生成'
  },
  {
    value: 1,
    label: '合并生成'
  },
  {
    value: 2,
    label: '外接企业生成'
  },
  {
    value: 3,
    label: '食堂换购生成'
  }
]
export const boxFromOptionsMapping = new Map(
  boxFromOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const canceledStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  { label: '未作废', value: 1 },
  { label: '已作废', value: 2 }
]
export const canceledStatusOptionsMapping = new Map(
  canceledStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const boxTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    label: '大通卡',
    value: 1,
    type: 'success'
  },
  {
    label: '小通卡',
    value: 2,
    type: 'success'
  },
  {
    label: '定制型(多选一)',
    value: 3,
    type: 'danger'
  },
  {
    label: '定制型(固定金额)',
    value: 4,
    type: 'danger'
  },
  {
    label: '蛋糕专用',
    value: 5,
    type: 'warning'
  },
  {
    label: '食堂换购',
    value: 6,
    type: 'warning'
  }
]
export const boxTypeOptionsMapping = new Map(
  boxTypeOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
