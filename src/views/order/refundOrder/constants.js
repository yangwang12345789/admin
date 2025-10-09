import { goodsTypeOptions } from '@/apis/gift/coupon'
import { orderSourceOptions, accountTypeOptions, orderStatusOptions } from '@/apis/order/order'
import { getOrderYearTimeObj } from '@/utils'
export const columns = [
  {
    name: 'odNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 180,
    align:'left'
  },
  {
    name: 'deliveryGoodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input',
    minWidth: 105,
    align:'left'
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    search: true,
    searchType: 'input',
    minWidth: 266,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'name',
    label: '收货人',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'mobile',
    label: '手机号',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'supName',
    label: '供应商名称',
    hidden: true,
    search: true,
    searchType: 'input',
    hasPermi: 'project:detail:supName'
  },
  {
    name: 'orderTime',
    label: '下单时间',
    minWidth: 143,
    search: true,
    searchType: 'date-time-range-2',
    value: getOrderYearTimeObj().range,
    lgspan: 12
  },
  {
    name: 'orderSource',
    label: '订单来源',
    hidden: true,
    search: true,
    searchType: 'select',
    options: orderSourceOptions.filter((item) => item.value !== 5)
  },
  {
    name: 'orderNo',
    label: '兑换单号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'exchangeGoodsName',
    label: '兑换商品名称',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'exchangeGoodsNo',
    label: '兑换商品编码',
    search: true,
    searchType: 'input',
    hidden: true
  },

  {
    name: 'boxId',
    label: '礼券券号',
    hidden: true,
    search: true,
    searchType: 'input',
    type: 'number'
  },
  {
    name: 'accountType',
    label: '账号类型',
    search: true,
    searchType: 'select',
    hidden: true,
    options: accountTypeOptions
  },
  {
    name: 'odNum',
    label: '发货数量',
    minWidth: 72
  },
  {
    name: 'name',
    label: '收货人',
    minWidth: 60
  },
  {
    name: 'mobile',
    label: '手机号',
    minWidth: 100
  },
  {
    name: 'odStatus',
    label: '订单状态',
    slot: true,
    minWidth: 78
  },

  {
    name: 'auditPayStatus',
    label: '对账状态',
    slot: true,
    minWidth: 146
  },
  {
    name: 'refundStatus',
    label: '退款状态',
    minWidth: 107,
    slot: true
  },
  {
    name: 'sendStatus',
    label: '物流状态',
    slot: true,
    minWidth: 73
  },

  {
    name: 'accountType',
    label: '账号类型',
    slot: true,
    minWidth: 76
  },

  {
    name: 'supName',
    label: '供应商',
    minWidth: 169,
    hasPermi: 'project:detail:supName',
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'cgName',
    label: '采购员',
    minWidth: 69
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 108
  }
]
