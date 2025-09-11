export const columns = [
  {
    name: 'orderNo',
    label: '发货单号'
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'orderStatus',
    label: '订单状态',
    slot: true
  },
  {
    name: 'afterSalesType',
    label: '客诉类型'
  },
  {
    name: 'orderRemark',
    label: '售后记录',
    slot: true
  },
  {
    name: 'afterSalesTime',
    label: '售后时间'
  },
  {
    name: 'orderTime',
    label: '下单时间'
  },
  {
    name: 'deliveryTime',
    label: '发货时间'
  },
  {
    name: 'solveTime',
    label: '客诉完成时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'afterSalesType',
    label: '客诉类型',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
  }
]
