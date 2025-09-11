import request from '@/utils/request'

// 筛选标签-列表
export function listLabel(data) {
  return request({
    url: '/miniManager/label/queryList',
    method: 'post',
    data: data
  })
}

// 筛选标签-详情
export function getLabel(labelId) {
  return request({
    url: '/miniManager/label/info?labelId=' + labelId,
    method: 'get'
  })
}

// 筛选标签-保存
export function addLabel(data) {
  return request({
    url: '/miniManager/label/save',
    method: 'post',
    data: data
  })
}

// 筛选标签-修改
export function updateLabel(data) {
  return request({
    url: '/miniManager/label/update',
    method: 'post',
    data: data
  })
}

// 筛选标签-删除
export function delLabel(labelId) {
  return request({
    url: '/miniManager/label/delete',
    method: 'post',
    data: { labelId }
  })
}

// 筛选标签-修改排序号
export function updateSortLabel(data) {
  return request({
    url: '/miniManager/label/updateSort',
    method: 'post',
    data: data
  })
}


// 筛选标签-查询所有筛选标签
export function getLabelList() {
  return request({
    url: '/miniManager/label/queryAll',
    method: 'get'
  })
}


// 场景管理
// 场景管理-列表
export function listScene(data) {
  return request({
    url: '/miniGiftManager/scene/queryList',
    method: 'post',
    data: data
  })
}

// 场景管理-详情
export function getScene(giftSceneId) {
  return request({
    url: '/miniGiftManager/scene/queryInfo?giftSceneId=' + giftSceneId,
    method: 'get'
  })
}

// 场景管理-保存
export function addScene(data) {
  return request({
    url: '/miniGiftManager/scene/save',
    method: 'post',
    data: data
  })
}

// 场景管理-修改
export function updateScene(data) {
  return request({
    url: '/miniGiftManager/scene/update',
    method: 'post',
    data: data
  })
}

// 场景管理-删除
export function delScene(giftSceneId) {
  return request({
    url: '/miniGiftManager/scene/delete',
    method: 'post',
    data: { giftSceneId }
  })
}

// 场景管理-修改排序号
export function updateSortScene(data) {
  return request({
    url: '/miniGiftManager/scene/updateSort',
    method: 'post',
    data: data
  })
}

// 场景管理-查询所有场景
export function getGiftSceneList() {
  return request({
    url: '/miniGiftManager/scene/queryAllList',
    method: 'get'
  })
}