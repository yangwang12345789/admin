import request from '@/utils/request'
// 登录
export function login(data) {
  return request({
    url: '/sys/user/login',
    method: 'post',
    data
  })
}
//退出登录
export function logout() {
  return request({
    url: '/sys/user/logout',
    method: 'get'
  })
}

// 获取登录信息
export function getInfo() {
  return request({
    url: '/sys/user/querySysUser',
    method: 'get'
  })
}

// 修改密码
export function updatePassword(data) {
  return request({
    url: '/sys/user/updateUserPwd',
    method: 'post',
    data
  })
}

// 手机号发送短息验证码
export function sendMobileCode(mobile) {
  return request({
    url: `/sms/sendMobileCode?mobile=${mobile}`,
    method: 'get'
  })
}

// 短信验证码校验接口
export function checkMobileCode(data) {
  return request({
    url: '/sms/checkMobileCode',
    method: 'post',
    data: data
  })
}

// 短信验证码校验接口
export function supRegister(data) {
  return request({
    url: '/supplier/supRegister',
    method: 'post',
    data: data
  })
}

// 批量上传文件
export function batchUpdateFile(data) {
  return request({
    url: `/oss/batchUpdateFile`,
    method: 'post',
    data
  })
}

// 上传文件接口
export function singleUpdateFile(data) {
  return request({
    url: `/oss/updateFile`,
    method: 'post',
    data
  })
}

// 品牌名称模糊搜索接口
export function queryBrandByName(data) {
  return request({
    url: `/spuAttrInfo/brand/queryBrandByName`,
    method: 'post',
    data
  })
}

// 模糊搜索电子券模板
export function searchCardTemps(data) {
  return request({
    url: '/admin/goodsCard/queryGoodsCardTempListByName',
    method: 'post',
    data: data
  })
}

// 模糊搜索供应商
export function searchSupplier(data) {
  return request({
    url: '/admin/supplier/querySupplierListByName',
    method: 'post',
    data: data
  })
}

// 查询所有一个分类接口
export function getFirstList(data) {
  return request({
    url: '/spuAttrInfo/category/queryCategoryList',
    method: 'post',
    data
  })
}

// 查询省份列表
export function partProvinceList() {
  return request({
    url: `/spuAttrInfo/region/partProvinceList`,
    method: 'get'
  })
}

// 查询分类树状结构
export function queryGoodsCategoryTree() {
  return request({
    url: `/spuAttrInfo/category/queryGoodsCategoryTree`,
    method: 'get'
  })
}
// 查看物流
export function queryLogisticsInfo(data) {
  return request({
    url: `/order/queryLogisticsInfo`,
    method: 'post',
    data
  })
}

// 商品查看日志
export function queryGoodsLog(data) {
  return request({
    url: `/admin/goods/queryGoodsLog`,
    method: 'post',
    data
  })
}
// 项目查看日志
export function queryProjectLogList(data) {
  return request({
    url: `/admin/project/queryProjectLogList`,
    method: 'post',
    data
  })
}

// 上传获取凭证
export function queryUpToken(data) {
  return request({
    url: `/oss/queryUpToken`,
    method: 'post',
    data
  })
}

// 获取规格
export function queryGoodsSkuList(mallGoodsId) {
  return request({
    url: `/admin/boxMall/mallGoods/queryGoodsSkuList?mallGoodsId=${mallGoodsId}`,
    method: 'get'
  })
}

export const businessTypeOptions = [
  { label: '全部', value: '' },
  { label: '项目管理', value: 1, link: '/project/order' },
  { label: '项目商品变更记录', value: 2, link: '/project/changeGoods' },
  { label: '线下采购订单', value: 3, link: '/project/purchaseOrder' },
  { label: '线下预付款单', value: 4, link: '/project/prepayOrder' },
  { label: '线下发货订单', value: 5, link: '/project/deliveryOrder' },
  { label: '礼券快捷生成管理', value: 6, link: '/project/giftPreBuild' },
  { label: '商品变更申请记录', value: 7, link: '/goods/changeRecord' }
]

export const businessTypeOptionsMapping = new Map(
  businessTypeOptions.map((item) => [item.value, item])
)
