export const columns = [
  {
    label: '订单号',
    name: 'qmOrderNo',
    search: true,
    searchType: 'input'
  },
  {
    label: '商品类别',
    name: 'goodsType',
    search: true,
    searchType: 'input',
    width: 80
  },
  {
    label: '商品分类',
    name: 'goodsCategory',
    width: 80
  },
  {
    label: '商品id',
    name: 'goodsId',
    search: true,
    searchType: 'input',
    width: 90
  },
  {
    label: '商品名称',
    name: 'goodsName',
    search: true,
    searchType: 'input',
    width: 150
  },
  {
    label: '数量',
    name: 'goodsNum',
    width: 50
  },
  {
    label: '商品实收金额',
    name: 'paidInAmount'
  },
  {
    label: '商品原价',
    name: 'goodsOriginalPrice'
  },
  {
    label: '商品销售额',
    name: 'goodsSalesPrice'
  },
  {
    label: '商品优惠金额',
    name: 'goodsDiscountAmount'
  },
  {
    label: '结账方式名称',
    name: 'settlementType',
    search: true,
    searchType: 'input'
  },
  {
    label: '三方退款单号',
    name: 'thirdRefundNo'
  },
  {
    label: '订单类型',
    name: 'orderType',
    search: true,
    searchType: 'input'
  },
  {
    label: '订单状态',
    name: 'orderStatus',
    search: true,
    searchType: 'input'
  },
  {
    label: '订单来源',
    name: 'orderSource',
    search: true,
    searchType: 'input'
  },
  {
    label: '营业日期',
    name: 'businessDate',
    width: 150
  },
  {
    label: '用户手机号',
    name: 'mobile',
    search: true,
    searchType: 'input',
    width: 100
  },
  {
    label: '支付时间',
    name: 'paymentTime',
    width: 150
  },
  {
    label: '下单时间',
    name: 'orderTime',
    width: 150
  },
  {
    label: '制单人姓名',
    name: 'createOrderBy'
  },
  {
    name: 'orderTime',
    label: '订单时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    width: 150
  }
]
