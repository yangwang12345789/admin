import { goodsTypeOptions } from '@/apis/gift/coupon'
import { getOrderYearTimeObj } from '@/utils'
import {
  sendStatusOptions,
  orderSourceOptions,
  refundStatusOptions,
  accountTypeOptions,
  orderStatusOptions,
  auditPayStatusOptions,
  afterSalesStatusOptions
} from '@/apis/order/order'
export const columns = [
  {
    name: 'odNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 210,
    align:'left'
  },
  {
    name: 'deliveryGoodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input',
    minWidth: 124,
    align:'left'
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
    name: 'orderSourceInfo',
    label: '来源详情',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'orderTime',
    label: '下单时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    value: getOrderYearTimeObj().range,
    lgspan: 12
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
    name: 'projectNo',
    label: '项目编码',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    search: true,
    searchType: 'input',
    minWidth: 302,
    showOverflowTooltip: true,
    align:'left'
  },

  {
    name: 'orderNo',
    label: '兑换单号',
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
    name: 'exchangeGoodsName',
    label: '兑换商品名称',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'payNo',
    label: '交易单号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'thrOrderNo',
    label: '外部订单号',
    search: true,
    searchType: 'input',
    hidden: true,
    lgspan: 6
  },
  {
    name: 'customerName',
    label: '外部客户名称',
    search: true,
    searchType: 'input',
    hidden: true,
    lgspan: 6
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
    name: 'odNum',
    label: '发货数量',
    minWidth: 72
  },

  {
    name: 'name',
    label: '收货人',
    minWidth: 88
  },
  {
    name: 'mobile',
    label: '手机号',
    minWidth: 116
  },
  {
    name: 'odStatus',
    label: '订单状态',
    slot: true,
    minWidth: 97
  },

  {
    name: 'orderSource',
    label: '订单来源',
    slot: true,
    minWidth: 98
  },
  {
    name: 'cgName',
    label: '采购员',
    minWidth: 80
  },
  {
    name: 'supName',
    label: '供应商',
    minWidth: 214,
    hasPermi: 'project:detail:supName',
    align:'left'
  },
  {
    name: 'orderTime',
    label: '下单时间',
    minWidth: 150
  },

  {
    name: 'deliveryTime',
    label: '发货时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'odStatuses',
    label: '订单状态',
    hidden: true,
    search: true,
    searchType: 'checkbox',
    options: orderStatusOptions,
    lgspan: 12,
    span: 24
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 100,
    align: 'center'
  }
]
