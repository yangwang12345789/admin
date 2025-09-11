import request from '@/utils/request'

// 查询消息公告列表
export function listNotice(data) {
  return request({
    url: '/sys/notice/queryNoticeList',
    method: 'post',
    data: data
  })
}

// 查询消息公告详细
export function getNotice(noticeId) {
  return request({
    url: `/sys/notice/queryNoticeInfo?noticeId=${noticeId}`,
    method: 'get'
  })
}

// 新增消息公告
export function addNotice(data) {
  return request({
    url: '/sys/notice/saveSysNotice',
    method: 'post',
    data: data
  })
}

// 修改消息公告
export function updateNotice(data) {
  return request({
    url: '/sys/notice/updateSysNotice',
    method: 'post',
    data: data
  })
}

// 删除消息公告
export function delNotice(noticeId) {
  const data = {
    noticeId
  }
  return request({
    url: '/sys/notice/deleteSysNotice',
    method: 'post',
    data: data
  })
}
export const noticeTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '管理端通知'
  },
  {
    value: 1,
    label: '移动端滚动通知'
  },
  {
    value: 2,
    label: '供应商端'
  },
  {
    value: 3,
    label: '移动端banner通知'
  },
  {
    value: 4,
    label: '小程序端滚动通知'
  }
]
export const noticeTypeOptionsMapping = new Map(
  noticeTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const noticeStatusOptions = [
  {
    value: 0,
    label: '关闭',
    type: 'danger'
  },
  {
    value: 1,
    label: '开启',
    type: 'success'
  }
]
export const noticeStatusOptionsMapping = new Map(
  noticeStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
