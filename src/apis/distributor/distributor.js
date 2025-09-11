import request from '@/utils/request'

// 分销商-列表查询
export function queryDistributorList(data) {
  return request({
    url: '/admin/distributor/queryDistributorList',
    method: 'post',
    data: data
  })
}

//分销商-详情查询
export function queryDistributorById(distributorId) {
  return request({
    url: `/admin/distributor/queryDistributorById?distributorId=${distributorId}`,
    method: 'get'
  })
}

// 分销商-新增
export function saveDistributor(data) {
  return request({
    url: '/admin/distributor/saveDistributor',
    method: 'post',
    data: data
  })
}

// 分销商-修改
export function updateDistributor(data) {
  return request({
    url: '/admin/distributor/updateDistributor',
    method: 'post',
    data: data
  })
}

// 根据分销商名称模糊搜索分销商信息
export function queryDistributorListByName(data) {
  return request({
    url: '/admin/distributor/queryDistributorListByName',
    method: 'post',
    data: data
  })
}

// 商品配置-商城商品列表
export function listMallGoods(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/queryMallGoodsList',
    method: 'post',
    data: data
  })
}

// 商品配置-商城商品详情
export function queryMallGoodsInfo(mallGoodsId) {
  return request({
    url: `/admin/distributorMall/mallGoods/queryMallGoodsInfo?mallGoodsId=${mallGoodsId}`,
    method: 'get'
  })
}

// 商品配置-修改商品
export function updateMallGoods(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/updateMallGoods',
    method: 'post',
    data: data
  })
}

// 商品配置-可关联商品列表查询
export function queryMallFromGoodsList(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/queryMallFromGoodsList',
    method: 'post',
    data: data
  })
}

// 商品配置-批量新增商品
export function batchConnectGoods(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/mallBatchSaveGoods',
    method: 'post',
    data: data
  })
}
// 商品配置-上架商品
export function connectMallGoods(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/batchConnectMallGoods',
    method: 'post',
    data
  })
}

// 商品配置-下架商品
export function disConnectMallGoods(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/batchDisConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 商品配置-批量修改售价
export function batchUpdateMallGoodsPrice(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/batchUpdateMallGoodsPrice',
    method: 'post',
    data: data
  })
}

// 商品配置-修改商品排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/updateMallGoodsSort',
    method: 'post',
    data: data
  })
}
// 商品配置-移除商品
export function deleteMallGoods(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/deleteMallGoods',
    method: 'post',
    data
  })
}

// 分销商订单列表
export function queryOrderList(data) {
  return request({
    url: '/admin/distributorOrder/queryOrderList',
    method: 'post',
    data
  })
}

// 分销商订单列表状态数量
export function queryOrderStatusCount() {
  return request({
    url: '/admin/distributorOrder/queryOrderStatusCount',
    method: 'get'
  })
}

// 分销商账号模糊搜索
export function queryUserListByName(data) {
  return request({
    url: '/sys/user/queryUserListByName',
    method: 'post',
    data
  })
}

// 修改分销商状态
export function updateDistributorStatus(data) {
  return request({
    url: '/admin/distributor/updateDistributorStatus ',
    method: 'post',
    data
  })
}

//分销商商品配置-查看日志
export function queryMallGoodsLogList(data) {
  return request({
    url: '/admin/distributorMall/mallGoods/queryMallGoodsLogList',
    method: 'post',
    data
  })
}

//分销商管理-查看日志
export function queryDistributorLogList(data) {
  return request({
    url: '/admin/distributor/queryDistributorLogList',
    method: 'post',
    data
  })
}

// 分销商活动配置-查看日志
export function queryMallActiveLogList(data) {
  return request({
    url: '/admin/distributorMall/mallActive/queryMallActiveLogList',
    method: 'post',
    data
  })
}

export const statusOptions = [
  {
    value: '',
    label: '全部'
  },
  { label: '开启', value: 0, type: 'success' },
  { label: '关闭', value: 1, type: 'danger' }
]
export const statusOptionsMapping = new Map(
  statusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const goodsStatusOptions = [
  { label: '全部', value: '' },
  { label: '待提交', value: 0 },
  { label: '待审核', value: 1, type: 'warning' },
  { label: '待复核', value: 2, type: 'warning' },
  { label: '审核通过', value: 3, type: 'success' },
  { label: '已下架', value: 4, type: 'info' }
]

export const goodsStatusOptionsMapping = new Map(
  goodsStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const mallGoodsStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '已上架',
    type: 'success'
  },
  {
    value: 0,
    label: '已下架',
    type: 'info'
  }
]

export const mallGoodsStatusOptionsMapping = new Map(
  mallGoodsStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
