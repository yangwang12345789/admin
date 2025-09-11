import request from '@/utils/request'

// 查询企业管理列表
export function listCompany(data) {
  return request({
    url: '/sms/company/query',
    method: 'post',
    data: data
  })
}

// 查询企业管理详细
export function getCompany(comId) {
  return request({
    url: '/sms/company/info?comId=' + comId,
    method: 'get'
  })
}

// 新增企业管理
export function addCompany(data) {
  return request({
    url: '/sms/company/save',
    method: 'post',
    data: data
  })
}

// 修改企业管理
export function updateCompany(data) {
  return request({
    url: '/sms/company/update',
    method: 'post',
    data: data
  })
}

// 删除企业管理
export function delCompany(comId) {
  return request({
    url: '/sms/company/delete',
    method: 'post',
    data: { comId }
  })
}

// 获取所有企业
export function getAllCompany() {
  return request({
    url: '/sms/company/queryAll',
    method: 'get'
  })
}

// 成员管理
// 查询成员管理列表
export function listCompanyUser(data) {
  return request({
    url: '/sms/company/user/query',
    method: 'post',
    data: data
  })
}

// 查询成员管理详细
export function getCompanyUser(comUserId) {
  return request({
    url: '/sms/company/user/info?comUserId=' + comUserId,
    method: 'get'
  })
}

// 新增成员管理
export function addCompanyUser(data) {
  return request({
    url: '/sms/company/user/save',
    method: 'post',
    data: data
  })
}

// 修改成员管理
export function updateCompanyUser(data) {
  return request({
    url: '/sms/company/user/update',
    method: 'post',
    data: data
  })
}

// 删除成员管理
export function delCompanyUser(comUserId) {
  return request({
    url: '/sms/company/user/delete',
    method: 'post',
    data: { comUserId }
  })
}

// 成员管理导入
export function importCompanyUser(data) {
  return request({
    url: '/sms/company/user/import',
    method: 'post',
    data: data
  })
}

// 短信任务
// 查询短信任务列表
export function listCompanyTask(data) {
  return request({
    url: '/sms/company/task/query',
    method: 'post',
    data: data
  })
}

// 查询短信任务详细
export function getCompanyTask(comTaskId) {
  return request({
    url: '/sms/company/task/info?comTaskId=' + comTaskId,
    method: 'get'
  })
}

// 新增短信任务
export function addCompanyTask(data) {
  return request({
    url: '/sms/company/task/save',
    method: 'post',
    data: data
  })
}

// 修改短信任务
export function updateCompanyTask(data) {
  return request({
    url: '/sms/company/task/update',
    method: 'post',
    data: data
  })
}

// 删除短信任务
export function delCompanyTask(comTaskId) {
  return request({
    url: '/sms/company/task/delete',
    method: 'post',
    data: { comTaskId }
  })
}

// 成员管理
// 查询短信发送记录列表
export function listLog(data) {
  return request({
    url: '/sms/log/query',
    method: 'post',
    data: data
  })
}

export const userTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '普通',
    type: 'success'
  },
  {
    value: 1,
    label: '特殊',
    type: 'warning'
  }
]

export const userTypeOptionsMapping = new Map(
  userTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const taskStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '开启',
    type: 'success'
  },
  {
    value: 1,
    label: '关闭',
    type: 'danger'
  }
]
export const taskStatusOptionsMapping = new Map(
  taskStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
// 短信类型数据字典
export const tempTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '短信'
  },
  {
    value: 1,
    label: '彩信'
  }
]
export const tempTypeOptionsMapping = new Map(
  tempTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const tempStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '待审核',
    type: 'warning'
  },
  {
    value: 1,
    label: '成功',
    type: 'success'
  },
  {
    value: 2,
    label: '失败',
    type: 'danger'
  }
]
export const tempStatusOptionsMapping = new Map(
  tempStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const logStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '待确认',
    type: 'warning'
  },
  {
    value: 1,
    label: '成功',
    type: 'success'
  },
  {
    value: 2,
    label: '失败',
    type: 'danger'
  }
]
export const logStatusOptionsMapping = new Map(
  logStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const timeStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '立即发送'
  },
  {
    value: 1,
    label: '定时发送'
  }
]
export const timeStatusOptionsMapping = new Map(
  timeStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
