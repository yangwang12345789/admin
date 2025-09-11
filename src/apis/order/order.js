import request from '@/utils/request'

// 查询订单详细
export function queryOrderDetailInfoById(odId) {
  return request({
    url: `/admin/order/queryOrderDetailInfoById?odId=${odId}`,
    method: 'get'
  })
}
// orderSource   0 礼券兑换 1 微信公众号  2 申工社 3  上海牌咖啡  4 世界甲礼 5-项目线下发货订单  6-渠道商城
export const orderSourceOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '礼券兑换',
    detailText: '下单礼券'
  },
  {
    value: 1,
    label: '微信公众号',
    detailText: '下单手机号'
  },
  {
    value: 2,
    label: '申工社',
    detailText: '下单用户'
  },
  {
    value: 3,
    label: '上海牌咖啡',
    detailText: '下单手机号'
  },
  {
    value: 4,
    label: '世界甲礼'
  },
  {
    value: 6,
    label: '渠道商城',
    detailText: '下单用户'
  },
  {
    value: 5,
    label: '项目线下发货订单',
    detailText: '下单用户'
  },
  {
    value: 7,
    label: '分销商渠道订单',
    detailText: '下单用户'
  }
]
export const orderSourceOptionsMapping = new Map(
  orderSourceOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const orderStatusOptions = [
  {
    value: 1,
    label: '待发货',
    type: 'danger'
  },
  {
    value: 2,
    label: '部分发货',
    type: 'danger'
  },
  {
    value: 3,
    label: '待收货'
  },
  {
    value: 4,
    label: '已完成',
    type: 'success'
  },
  {
    value: 5,
    label: '已退款',
    type: 'info'
  }
]
export const orderStatusOptionsMapping = new Map(
  orderStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const auditPayStatusOptions = [
  { label: '全部', value: '' },
  { label: '待采购对账', value: 0, type: 'warning' },
  { label: '待财务对账', value: 1, type: 'warning' },
  { label: '已对账', value: 2, type: 'success' },
  { label: '已退单待回款', value: 3, type: 'danger' },
  { label: '已退单已回款', value: 4, type: 'success' }
]

export const auditPayStatusOptionsMapping = new Map(
  auditPayStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const refundStatusOptions = [
  { label: '全部', value: '' },
  { label: '待供应商退款', value: 0, type: 'warning' },
  { label: '供应商退款驳回', value: 1, type: 'danger' },
  { label: '待财务审核', value: 2, type: 'warning' },
  { label: '财务审核通过', value: 3, type: 'success' },
  { label: '财务退款驳回', value: 4, type: 'danger' }
]

export const refundStatusOptionsMapping = new Map(
  refundStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const replaceStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '代发'
  },
  {
    value: 2,
    label: '非代发'
  }
]
export const replaceStatusOptionsMapping = new Map(
  replaceStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const accountTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '商家自营'
  },
  {
    value: 1,
    label: '平台代理'
  }
]
export const accountTypeOptionsMapping = new Map(
  accountTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const afterTypeOptions = [
  {
    value: 1,
    label: '投诉'
  },
  {
    value: 2,
    label: '咨询'
  }
]

export const reasonOptions = [
  {
    value: 0,
    label: '商品缺货'
  },
  {
    value: 1,
    label: '协商一致退款'
  },
  {
    value: 2,
    label: '客户错拍/多拍'
  },
  {
    value: 3,
    label: '收货信息有误'
  },
  {
    value: 4,
    label: '其他'
  }
]

// 售后状态数据字典
export const afterSalesStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '处理中'
  },
  {
    value: 2,
    label: '已处理'
  }
]
export const afterSalesStatusOptionsMapping = new Map(
  afterSalesStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const pushStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '推送失败',
    type: 'danger'
  },
  {
    value: 0,
    label: '推送成功',
    type: 'success'
  }
]
export const pushStatusOptionsMapping = new Map(
  pushStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const taiBaoPushStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '待推送',
    type: 'warning'
  },
  {
    value: 1,
    label: '请求成功',
    type: 'success'
  },
  {
    value: 2,
    label: '请求失败',
    type: 'danger'
  }
]
export const taiBaoPushStatusOptionsMapping = new Map(
  taiBaoPushStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const taiBaoPushStatusListOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '待推送',
    type: 'warning'
  },
  {
    value: 1,
    label: '部分推送',
    type: 'danger'
  },
  {
    value: 2,
    label: '全部推送',
    type: 'success'
  }
]

export const taiBaoPushStatusListOptionsMapping = new Map(
  taiBaoPushStatusListOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const taiBaoLastPushStatus = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 2,
    label: '请求失败',
    type: 'danger'
  },
  {
    value: 1,
    label: '请求成功',
    type: 'success'
  }
]

export const taiBaoLastPushStatusMapping = new Map(
  taiBaoLastPushStatus.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const paymentMethodOptions = [
  {
    value: 0,
    label: '礼豆支付'
  },
  {
    value: 1,
    label: '微信支付'
  },
  {
    value: 2,
    label: '礼豆微信混合支付'
  },
  {
    value: 3,
    label: '第三方积分支付'
  },
  {
    value: 4,
    label: '用户余额支付'
  },
  {
    value: 5,
    label: '用户余额微信混合支付'
  },
  {
    value: 6,
    label: '用户积分支付'
  },
  {
    value: 7,
    label: '兑换卡兑换'
  }
]
export const paymentMethodOptionsMapping = new Map(
  paymentMethodOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const logisticsOrderOptions = [
  {
    value: '',
    label: '全部',
    name: 'allCount'
  },
  {
    value: 1,
    label: '无动态',
    name: 'noStateCount'
  },
  {
    value: 2,
    label: '物流中',
    name: 'stateingCount'
  },
  {
    value: 3,
    label: '物流轨迹异常',
    name: 'stateErrorCount'
  },
  {
    value: 4,
    label: '已签收',
    name: 'statedCount'
  }
]

export const logisticsOrderOptionsMapping = new Map(
  logisticsOrderOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const sendStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  // {
  //   value: 0,
  //   label: '无单号',
  //   type: 'danger'
  // },
  {
    value: 1,
    label: '无物流',
    type: 'danger'
  },
  {
    value: 2,
    label: '物流中',
    type: 'warning'
  },
  {
    value: 3,
    label: '自动签收',
    type: 'success'
  },
  {
    value: 4,
    label: '手动签收',
    type: 'success'
  }
]
export const sendStatusOptionsMapping = new Map(
  sendStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
export const sendStatusDetailOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '查不到',
    type: 'danger'
  },
  {
    value: 2,
    label: '物流中',
    type: 'warning'
  },
  {
    value: 3,
    label: '自动签收',
    type: 'success'
  },
  {
    value: 4,
    label: '手动签收',
    type: 'success'
  }
]

export const sendStatusDetailOptionsMapping = new Map(
  sendStatusDetailOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const pendingTabStatusOptions = [
  {
    value: 2,
    label: '待发货',
    name: 'waitCount'
  },
  {
    value: 1,
    label: '超48小时未发货',
    name: 'overWaitCount'
  },
  {
    value: 3,
    label: '部分发货',
    name: 'partCount'
  },
  {
    value: '',
    label: '全部',
    name: 'allCount'
  }
]

export const saleTabStatusOptions = [
  {
    value: '',
    label: '全部',
    name: 'allCount'
  },
  {
    value: 1,
    label: '处理中',
    name: 'serveingCount'
  },
  {
    value: 2,
    label: '已处理',
    name: 'serveendCount'
  }
]

export const refundodStatusOptions = [
  {
    value: 2,
    label: '待财务退款',
    name: 'waitJarliRefundCount'
  },
  {
    value: 1,
    label: '待供应商退款',
    name: 'waitSupRefundCount'
  },
  {
    value: 3,
    label: '已退款',
    name: 'successRefundCount'
  },
  {
    value: 4,
    label: '已关闭',
    name: 'failRefundCount'
  },
  {
    value: '',
    label: '全部',
    name: 'allCount'
  }
]

export const logisticTabssOrderOptions = [
  {
    value: 1,
    label: '无动态',
    name: 'noStateCount'
  },
  {
    value: 2,
    label: '物流中',
    name: 'stateingCount'
  },
  {
    value: 3,
    label: '物流轨迹异常',
    name: 'stateErrorCount'
  },
  {
    value: 4,
    label: '已签收',
    name: 'statedCount'
  },
  {
    value: '',
    label: '全部',
    name: 'allCount'
  }
]
export const refundodStatusOptionsMapping = new Map(
  refundodStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const convertOrderStatusOptions = [
  { label: '全部', value: '', name: 'allCount' },
  { label: '待发货', value: 1, name: 'waitCount', type: 'warning' },
  { label: '部分发货', value: 2, name: 'partCount', type: 'danger' },
  { label: '全部发货', value: 3, name: 'allSendCount', type: 'success' },
  { label: '已退款', value: 5, name: 'successRefundCount', type: 'info' }
]
export const convertOrderStatusOptionsMapping = new Map(
  convertOrderStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const taibaoTabStatusOptions = convertOrderStatusOptions
export const taibaoTabStatusOptionsMapping = convertOrderStatusOptionsMapping
