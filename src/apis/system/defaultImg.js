import request from '@/utils/request'

// 默认图列表
export function defaultImgList() {
  return request({
    url: '/sys/querySysImgList',
    method: 'get'
  })
}

// 默认图更新
export function defaultImgUpdate(data) {
  return request({
    url: '/sys/updateAdSysImg',
    method: 'post',
    data: data
  })
}

// 查询默认图详情
export function defaultImgInfo(id) {
  return request({
    url: '/sys/querySysImgById',
    method: 'post',
    data: { id }
  })
}
export function weiXinUserList() {
  return request({
    url: '/sys/weiXinUserList',
    method: 'get'
  })
}
