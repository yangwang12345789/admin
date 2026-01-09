import { goodsTypeOptions } from '@/apis/gift/coupon'
import {
  sendStatusOptions,
  orderSourceOptions,
  refundStatusOptions,
  accountTypeOptions,
  orderStatusOptions,
  afterSalesStatusOptions
} from '@/apis/order/order'
import { getOrderYearTimeObj } from '@/utils'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 46
  },
  {
    name: 'odNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 184,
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
    name: 'boxId',
    label: '礼券券号',
    hidden: true,
    search: true,
    searchType: 'input',
    type: 'number'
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
    name: 'afterSalesTime',
    label: '售后处理时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'afterSalesContent',
    label: '售后类型',
    hidden: true,
    search: true,
    searchType: 'select',
    options: []
  },
  {
    name: 'projectNo',
    label: '项目编号',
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
    name: 'supName',
    label: '供应商名称',
    hidden: true,
    search: true,
    searchType: 'input',
    hasPermi: 'project:detail:supName'
  },
  {
    name: 'deliveryGoodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input',
    minWidth: 120,
    align:'left'
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 250,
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
    name: 'customerName',
    label: '外部客户名称',
    search: true,
    searchType: 'input',
    hidden: true,
    lgspan: 6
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
    name: 'deliveryTime',
    label: '发货时间',
    search: true,
    searchType: 'date-time-range-2',
    hidden: true,
    lgspan: 12
  },
  {
    name: 'odNum',
    label: '发货数量',
    minWidth: 72
  },
  {
    name: 'name',
    label: '收货人',
    minWidth: 72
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
    minWidth: 100
  },
  {
    name: 'sendStatus',
    label: '物流状态',
    slot: true,
    minWidth: 80
  },

  {
    name: 'afterSalesStatus',
    label: '售后状态',
    slot: true,
    minWidth: 100
  },
  {
    name: 'afterSalesId',
    label: '沟通记录',
    slot: true,
    minWidth: 100
  },
  {
    name: 'accountType',
    label: '账号类型',
    slot: true,
    minWidth: 100
  },

  {
    name: 'supName',
    label: '供应商',
    minWidth: 180,
    hasPermi: 'project:detail:supName',
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'cgName',
    label: '采购员',
    minWidth: 80
  },
  {
    name: 'orderTime',
    label: '下单时间',
    minWidth: 150
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 100
  }
]
