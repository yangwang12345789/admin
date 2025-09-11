import request from '@/utils/request'

// 图片分类-列表
export function queryImgCategoryList(data) {
  return request({
    url: '/admin/sysImgLibrary/queryImgCategoryList',
    method: 'post',
    data: data
  })
}

// 图片分类-详情查询
export function queryImgCategoryInfo(cid) {
  return request({
    url: `/admin/sysImgLibrary/queryImgCategoryInfo?cid=${cid}`,
    method: 'get'
  })
}

// 图片分类-分类新增
export function saveImgCategory(data) {
  return request({
    url: '/admin/sysImgLibrary/saveImgCategory',
    method: 'post',
    data: data
  })
}

// 图片分类-分类修改
export function updateImgCategory(data) {
  return request({
    url: '/admin/sysImgLibrary/updateImgCategory',
    method: 'post',
    data: data
  })
}

// 图片分类-删除
export function deleteImgCategory(cid) {
  return request({
    url: '/admin/sysImgLibrary/deleteImgCategory',
    method: 'post',
    data: { cid }
  })
}

// 图片管理-列表
export function queryImgList(data) {
  return request({
    url: '/admin/sysImgLibrary/queryImgList',
    method: 'post',
    data: data
  })
}

// 图片管理-详情查询
export function queryImgInfo(imgId) {
  return request({
    url: `/admin/sysImgLibrary/queryImgInfo?imgId=${imgId}`,
    method: 'get'
  })
}

// 图片管理-新增
export function saveImg(data) {
  return request({
    url: '/admin/sysImgLibrary/saveImg',
    method: 'post',
    data: data
  })
}

// 图片管理-修改
export function updateImg(data) {
  return request({
    url: '/admin/sysImgLibrary/updateImg',
    method: 'post',
    data: data
  })
}

// 图片管理-删除
export function deleteImg(imgId) {
  return request({
    url: '/admin/sysImgLibrary/deleteImg',
    method: 'post',
    data: { imgId }
  })
}
