import request from '@/utils/request'

// 分销商客户-列表查询
export function queryChannelList(data) {
  return request({
    url: '/admin/distributor/queryChannelList',
    method: 'post',
    data: data
  })
}

//分销商客户-详情查询
export function queryDistributorById(channelId) {
  return request({
    url: `/admin/distributor/queryChannelInfo?channelId=${channelId}`,
    method: 'get'
  })
}

// 分销商客户-新增
export function saveDistributor(data) {
  return request({
    url: '/admin/distributor/saveDistributorChannel',
    method: 'post',
    data: data
  })
}

// 分销商客户-修改
export function updateDistributor(data) {
  return request({
    url: '/admin/distributor/updateDistributorChannel',
    method: 'post',
    data: data
  })
}

export const channelStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  { label: '开启', value: 0, type: 'success' },
  { label: '关闭', value: 1, type: 'danger' }
]
export const channelStatusOptionsMapping = new Map(
  channelStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
