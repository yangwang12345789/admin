import request from '@/utils/request'

// 查询商品列表
export function listGoods(data) {
  return request({
    url: '/admin/goods/queryGoodsSpuList',
    method: 'post',
    data: data
  })
}

// 查询商品详细
export function getGoods(goodsId) {
  return request({
    url: `/admin/goods/queryGoodSpuInfo?goodsId=${goodsId}`,
    method: 'get'
  })
}

// 新增商品
export function addGoods(data) {
  return request({
    url: '/admin/goods/saveGoods',
    method: 'post',
    data: data
  })
}
// 修改商品
export function updateGoods(data) {
  return request({
    url: '/admin/goods/updateGoods',
    method: 'post',
    data: data
  })
}
// 一个是商品信息编辑， 一个是价格编辑
export function updateGoodsInfo(data) {
  return request({
    url: '/admin/goods/updateGoodsInfo',
    method: 'post',
    data: data
  })
}

// 修改库存
export function updateStock(data) {
  return request({
    url: '/admin/goods/updateGoodsSkuStock',
    method: 'post',
    data: data
  })
}

// 查询库存详细
export function getStock(goodsId) {
  return request({
    url: `/admin/goods/queryGoodsSkuStockList?goodsId=${goodsId}`,
    method: 'get'
  })
}

// 复制商品
export function copyGoods(goodsId) {
  return request({
    url: '/admin/goods/goodsCopy',
    method: 'post',
    data: { goodsId }
  })
}

// 待复核
export function auditPricePassGoods(data) {
  return request({
    url: '/admin/goods/audit/goodsPriceAuditPass',
    method: 'post',
    data: data
  })
}

// 商品总经办审核通过
export function auditGmoPassGoods(data) {
  return request({
    url: '/admin/goods/audit/goodsGmoAuditPass',
    method: 'post',
    data: data
  })
}

// 商品审核通过
export function auditPassGoods(data) {
  return request({
    url: '/admin/goods/audit/goodsInfoAuditPass',
    method: 'post',
    data: data
  })
}

// 商品审核驳回
export function auditRefuseGoods(data) {
  return request({
    url: '/admin/goods/audit/goodsAuditRefuse',
    method: 'post',
    data: data
  })
}

// 商品下架
export function offShelf(data) {
  return request({
    url: '/admin/goods/goodsOffShelf',
    method: 'post',
    data: data
  })
}

// 商品申请下架审核
export function offShelfApply(data) {
  return request({
    url: '/admin/goods/audit/applyOffShelf',
    method: 'post',
    data: data
  })
}

//商城情况
export function listMallGoods(data) {
  return request({
    url: '/admin/goods/queryConnectMallList',
    method: 'post',
    data: data
  })
}

// 套餐情况-查询关联套餐
export function listGoodsPackage(data) {
  return request({
    url: '/admin/goods/queryGroupGoodsList',
    method: 'post',
    data: data
  })
}

// 套餐情况-关联套餐批量上架
export function batchConnectMall(data) {
  return request({
    url: '/admin/goods/batchConnectMall',
    method: 'post',
    data: data
  })
}

// 套餐情况-关联套餐批量下架
export function disBatchConnectMall(data) {
  return request({
    url: '/admin/goods/disBatchConnectMall',
    method: 'post',
    data: data
  })
}

// 商城情况-批量修改售价
export function mallGoodsUpdatePrice(data) {
  return request({
    url: '/admin/goods/batchUpdateMallGoodsPrice',
    method: 'post',
    data: data
  })
}

export function commitGoods(goodsId) {
  return request({
    url: '/admin/goods/goodsCommit',
    method: 'post',
    data: { goodsId }
  })
}

// 商城情况-批量商品替换获取原商品信息--未完成
export function getMallGoodsSpuInfo(mallGoodsId) {
  return request({
    url: '/goodsManager/queryMallGoodsSpuInfo?mallGoodsId=' + mallGoodsId,
    method: 'get'
  })
}

// 商城情况-批量商品替换
export function mallGoodsReplaceGoods(data) {
  return request({
    url: '/admin/goods/batchReplaceGoods',
    method: 'post',
    data: data
  })
}

// 商城情况-商品替换-根据商品编码查询单品或组合品信息--未完成
export function searchGoodsNo2(data) {
  return request({
    url: '/goodsManager/queryGoodsOrMergeGoods/goodsNo',
    method: 'post',
    data
  })
}

// 集采商品导入
export function groupImportGoods(data) {
  return request({
    url: '/admin/goods/importGoodsSpu',
    method: 'post',
    data: data
  })
}

// 变更商品信息申请
export function applyGoodsInfoChange(data) {
  return request({
    url: '/admin/goods/goodsChange/applyGoodsInfoChange',
    method: 'post',
    data: data
  })
}
// 查询69码相同产品--未完成
export function queryByGoodsIdAndPriceType(data) {
  return request({
    url: '/goodsManager/sameGoods/queryByGoodsIdAndPriceType',
    method: 'post',
    data: data
  })
}

//商城情况-变更商品信息-商品编码搜索商品信息
export function queryGoodsByGoodsNo(data) {
  return request({
    url: `/admin/goods/queryGoodsByGoodsNo?goodsNo=${data.goodsNo}`,
    method: 'get'
  })
}

// 列表筛选
export const goodsStatusOptions = [
  { label: '全部', value: '', name: 'allGoodsNum' },
  { label: '待提交', value: 0, name: 'wattingNum' },
  { label: '待审核', value: 1, name: 'waitAuditSpuInfoNum' },
  { label: '待复核', value: 2, name: 'waitAuditPriceNum' },
  { label: '审核通过', value: 3, name: 'onShelvesNum', type: 'success' },
  { label: '已下架', value: 4, name: 'offShelvesNum' },
  {
    label: '库存不足',
    value: 2,
    name: 'stockWarnNum',
    info: '仅筛选审核通过的库存'
  },
  { label: '商城使用', value: 3, name: 'mallUsedNum' }
]

// 0 待提交  1待审核  2 待复核  3.审核通过  4已下架
export const goodsStatusOptions2 = [
  { label: '全部', value: '' },
  { label: '待提交', value: 0 },
  { label: '待审核', value: 1, type: 'warning' },
  { label: '待复核', value: 2, type: 'warning' },
  { label: '审核通过', value: 3, type: 'success' },
  { label: '已下架', value: 4, type: 'info' }
]

export const goodsStatusOptions2Mapping = new Map(
  goodsStatusOptions2.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const matchStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未匹配',
    type: 'danger'
  },
  {
    value: 1,
    label: '已匹配',
    type: 'success'
  }
]
export const matchStatusOptionsMapping = new Map(
  matchStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const skuBarcodeDelFlagOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '正常',
    type: 'success'
  },
  {
    value: 1,
    label: '已失效',
    type: 'danger'
  }
]
export const skuBarcodeDelFlagOptionsMapping = new Map(
  skuBarcodeDelFlagOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const priceTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '正常商品'
  },
  {
    value: 1,
    label: '特价商品'
  }
]
export const priceTypeOptionsMapping = new Map(
  priceTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const stockProductOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '非库存商品'
  },
  {
    value: 1,
    label: '库存商品'
  }
]
export const stockProductOptionsMapping = new Map(
  stockProductOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const oneSendTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '可以代发'
  },
  {
    value: 2,
    label: '不能代发'
  }
]
export const oneSendTypeOptionsMapping = new Map(
  oneSendTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const spuTaxTypeOptions = [
  {
    value: 4,
    label: '6%',
    spuTaxType: 6
  },
  {
    value: 1,
    label: '9%',
    spuTaxType: 9
  },
  {
    value: 2,
    label: '13%',
    spuTaxType: 13
  },
  {
    value: 3,
    label: '免增值税',
    spuTaxType: 0
  }
]
export const spuTaxTypeOptionsMapping = new Map(
  spuTaxTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const orderSplitTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '拆分多包裹发货',
    type: 'success'
  },
  {
    value: 1,
    label: '打包后统一发货',
    type: 'warning'
  }
]
export const orderSplitTypeOptionsMapping = new Map(
  orderSplitTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const skuChooseStatusOptions = [
  {
    value: 1,
    label: '不可选'
  },
  {
    value: 2,
    label: '可选'
  }
]
