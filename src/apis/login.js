import request from '@/utils/request'

export function login(data) {
  return request({
    url: '/sys/login',
    method: 'post',
    data
  })
}

export function getInfo() {
  return request({
    url: '/sys/login/info',
    method: 'get'
  })
}

export function logout() {
  return request({
    url: '/sys/logout',
    method: 'post'
  })
}

// 修改密码
export function updatePassword(data) {
  return request({
    url: '/sys/user/updatePassword',
    method: 'post',
    data
  })
}

// 获取首页数据
export function homeData() {
  return request({
    url: '/home/query',
    method: 'get'
  })
}

// 轮询消息通知
export function getUnreadNews() {
  return request({
    url: '/sys/notice/queryLastUnReadNotice',
    method: 'get'
  })
}

// 标记信息已读
export function noticemarkReadNotice(noticeId) {
  return request({
    url: `/sys/notice/markReadNotice`,
    method: 'post',
    data: { noticeId }
  })
}

// 获取消息通知列表
export function noticeList(data) {
  return request({
    url: '/sys/query/noticeList',
    method: 'post',
    data
  })
}

// 获取消息通知列表
export function noticeInfo(noticeId) {
  return request({
    url: '/sys/query/noticeInfo?noticeId=' + noticeId,
    method: 'get'
  })
}

// 全部设置已读
export function setReadAll(data) {
  return request({
    url: '/sys/markReadNotice',
    method: 'post',
    data
  })
}
