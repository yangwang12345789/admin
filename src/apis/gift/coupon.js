import request from '@/utils/request'

// 查询商城列表
export function listMall(data) {
  return request({
    url: '/admin/boxMall/queryBoxMallList',
    method: 'post',
    data: data
  })
}

// 查询商城详细
export function getMall(mallId) {
  return request({
    url: `/admin/boxMall/queryBoxMallInfo?mallId=${mallId}`,
    method: 'get'
  })
}

// 新增商城
export function addMall(data) {
  return request({
    url: '/admin/boxMall/saveBoxMall',
    method: 'post',
    data: data
  })
}

// 修改商城
export function updateMall(data) {
  return request({
    url: '/admin/boxMall/updateBoxMall',
    method: 'post',
    data: data
  })
}

// 删除商城
export function delMall(mallId) {
  const data = {
    mallId
  }
  return request({
    url: '/admin/boxMall/deleteBoxMall',
    method: 'post',
    data: data
  })
}

// 礼券商城-商品配置-列表查询
export function listMallGoods(data) {
  return request({
    url: '/admin/boxMall/mallGoods/queryBoxMallGoodsList',
    method: 'post',
    data: data
  })
}

//礼券商城-商品配置-详情查询
export function queryBoxMallGoodsInfo(mallGoodsId) {
  return request({
    url: `/admin/boxMall/mallGoods/queryBoxMallGoodsInfo?mallGoodsId=${mallGoodsId}`,
    method: 'get'
  })
}

//礼券商城-商品配置-可关联商品列表查询
export function listMallFromGoods(data) {
  return request({
    url: '/admin/boxMall/mallGoods/queryMallFromGoodsList',
    method: 'post',
    data
  })
}

// 礼券商城-批量新增商品
export function batchConnectGoods(data) {
  return request({
    url: '/admin/boxMall/mallGoods/boxMallBatchSaveGoods',
    method: 'post',
    data: data
  })
}

// 礼券商城-商城修改排序号
export function updateMallGoodsSort(data) {
  return request({
    url: '/admin/boxMall/mallGoods/boxMallUpdateMallGoodsSort',
    method: 'post',
    data: data
  })
}

// 商城-商品配置-批量修改售价
export function mallGoodsUpdatePrice(data) {
  return request({
    url: '/admin/boxMall/mallGoods/boxMallBatchUpdatePrice',
    method: 'post',
    data: data
  })
}

// 礼券商城-商城商品-上架
export function connectMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/boxMall/mallGoods/boxMallBatchConnectMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}

// 礼券商城-商城商品-下架
export function disConnectMallGoods(data) {
  return request({
    url: '/admin/boxMall/mallGoods/boxMallBatchDisConnectMallGoods',
    method: 'post',
    data: data
  })
}

// 礼券商城-商城商品-移除
export function deleteMallGoods(mallGoodsIdList) {
  return request({
    url: '/admin/boxMall/mallGoods/boxMallDeleteMallGoods',
    method: 'post',
    data: { mallGoodsIdList }
  })
}

// 礼券商城-活动配置-列表查询
export function giftActiveList(data) {
  return request({
    url: '/admin/boxMall/mallActive/queryBoxMallActiveList',
    method: 'post',
    data: data
  })
}

// 礼券商城-活动配置-活动详情
export function mallActiveInfo(mallActiveId) {
  return request({
    url: `/admin/boxMall/mallActive/queryBoxMallActiveInfo?mallActiveId=${mallActiveId}`,
    method: 'get'
  })
}

// 礼券商城-活动配置--活动新增
export function saveMallActive(data) {
  return request({
    url: '/admin/boxMall/mallActive/saveBoxMallActive',
    method: 'post',
    data: data
  })
}

// 礼券商城-活动配置--活动编辑
export function updateMallActive(data) {
  return request({
    url: '/admin/boxMall/mallActive/updateBoxMallActive',
    method: 'post',
    data: data
  })
}

// 礼券商城-活动配置-活动删除
export function activeConnectDelete(mallActiveId) {
  return request({
    url: '/admin/boxMall/mallActive/deleteBoxMallActive',
    method: 'post',
    data: { mallActiveId }
  })
}

// 礼券商城-活动配置-修改活动排序号
export function updateMallActiveSort(data) {
  return request({
    url: '/admin/boxMall/mallActive/updateBoxMallActiveSort',
    method: 'post',
    data: data
  })
}

// 礼券商城-活动配置-活动状态变更
export function updateMallActiveStatus(data) {
  return request({
    url: '/admin/boxMall/mallActive/updateBoxMallActiveStatus',
    method: 'post',
    data: data
  })
}

// 查看礼券
export function listCardTemp(data) {
  return request({
    url: '/admin/boxMall/queryBoxTempList',
    method: 'post',
    data: data
  })
}

//礼券商城-活动配置-活动预览
export function queryActivePreviewInfoByMallId(mallId) {
  return request({
    url: `/admin/boxMall/mallActive/queryActivePreviewInfoByMallId?mallId=${mallId}`,
    method: 'get'
  })
}

//礼券商城-活动配置-查询商城商品一级分类信息
export function queryActivePreviewMallGoodsCategoryList(mallId) {
  return request({
    url: `/admin/boxMall/mallActive/queryActivePreviewMallGoodsCategoryList?mallId=${mallId}`,
    method: 'get'
  })
}

// 活动修改选择商品详情选择商品模糊搜索
export function queryBoxMallGoodsByName(data) {
  return request({
    url: '/admin/boxMall/mallGoods/queryBoxMallGoodsByName',
    method: 'post',
    data: data
  })
}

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

export const sameGoodsStatusOptions = [
  { label: '全部', value: '' },
  { label: '无同产品', value: 0 },
  { label: '有低价同产品', value: 1 },
  { label: '有其他同产品', value: 2 }
]

export const sameGoodsStatusOptionsMapping = new Map(
  sameGoodsStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const spuUseTypeOptions = [
  { label: '全部', value: '' },
  {
    value: 1,
    label: '通用',
    type: 'success'
  },
  {
    value: 2,
    label: '专用',
    type: 'warning'
  },
  {
    value: 3,
    label: '定制专用'
  }
]

export const spuUseTypeOptionsMapping = new Map(
  spuUseTypeOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const goodsTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '单品',
    type: 'success'
  },
  {
    value: 1,
    label: '电子券',
    type: 'warning'
  },
  {
    value: 2,
    label: '组合品',
    type: 'warning'
  }
]

export const goodsTypeOptionsMapping = new Map(
  goodsTypeOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)
export const activeFloorOptions = [
  {
    value: 1,
    label: 'Banner轮播区'
  },
  {
    value: 2,
    label: '热门主题'
  },
  {
    value: 3,
    label: '瓷片区'
  },
  {
    value: 4,
    label: '活动区'
  },
  {
    value: 5,
    label: '爆款推荐'
  }
]
export const activeFloorOptionsMapping = new Map(
  activeFloorOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const activeJumpOptions = [
  {
    value: 1,
    label: '商品详情'
  },
  {
    value: 2,
    label: '商品列表'
  },
  {
    value: 3,
    label: '不跳转'
  },
  {
    value: 4,
    label: '跳转消息'
  }
]
export const activeJumpOptionsMapping = new Map(
  activeJumpOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const activeTypeOptions = [
  {
    value: 0,
    label: '余额',
    type: 'success'
  },
  {
    value: 1,
    label: '积分',
    type: 'warning'
  }
]

export const activeTypeOptionsMapping = new Map(
  activeTypeOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const activeStatusOptions = [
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
export const activeStatusOptionsMapping = new Map(
  activeStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const miniActiveGoodsOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 2,
    label: '未关联',
    type: 'danger'
  },
  {
    value: 1,
    label: '已关联',
    type: 'success'
  }
]
export const miniActiveGoodsOptionsMapping = new Map(
  miniActiveGoodsOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const activeShowContentTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '只有活动图片'
  },
  {
    value: 2,
    label: '活动商品前三条'
  },
  {
    value: 3,
    label: '活动图片+活动商品'
  }
]
export const activeShowContentTypeOptionsMapping = new Map(
  activeShowContentTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const mallTypeOptions = [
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
    label: '定制多选一',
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
  },
  {
    label: '逾期商城',
    value: 7,
    type: 'warning'
  }
]
export const mallTypeOptionsMapping = new Map(mallTypeOptions.map((item) => [+item.value, item]))
