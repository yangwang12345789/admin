import request from '@/utils/request'

//吉客云匹配商品列表查询
export function queryJiKeYunMatchingGoodsList(data) {
  return request({
    url: '/jiKeYunGoods/queryJiKeYunMatchingGoodsList',
    method: 'post',
    data: data
  })
}

// 批量加入吉客云匹配商品
export function batchAddJiKeYunMatchingGoods(data) {
  return request({
    url: '/jiKeYunGoods/batchAddJiKeYunMatchingGoods',
    method: 'post',
    data: data
  })
}

//吉客云批量匹配
export function batchMatchingGoods(data) {
  return request({
    url: '/jiKeYunGoods/batchMatchingGoods',
    method: 'post',
    data: data
  })
}

// 删除
export function deleteJiKeYunGoods(data) {
  return request({
    url: '/jiKeYunGoods/deleteJiKeYunMatchingGoods',
    method: 'post',
    data: data
  })
}
