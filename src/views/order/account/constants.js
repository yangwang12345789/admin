import {
  auditPayStatusOptions,
  orderSourceOptions,
  orderStatusOptions,
  sendStatusOptions
} from '@/apis/order/order'
import { getOrderYearTimeObj } from '@/utils'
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
    minWidth: 122,
    align:'left'
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    search: true,
    searchType: 'input',
    minWidth: 274,
    showOverflowTooltip: true,
    align:'left'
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
    hidden: true,
    search: true,
    value: getOrderYearTimeObj().range,
    searchType: 'date-time-range-2',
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
    name: 'orderSourceInfo',
    label: '来源详情',
    search: true,
    searchType: 'input',
    hidden: true
  },

  {
    name: 'sendStatus',
    label: '物流状态',
    hidden: true,
    search: false,
    searchType: 'select',
    options: sendStatusOptions
  },
  {
    name: 'odNum',
    label: '发货数量',
    minWidth: 76
  },
  {
    name: 'goodsOneSupPrice',
    label: '供货单价',
    minWidth: 76
  },
  {
    name: 'goodsTaxValue',
    label: '税点',
    unit: '%',
    minWidth: 58
  },

  {
    name: 'auditPayStatuses',
    label: '对账状态',
    slot: true,
    minWidth: 146,
    search: true,
    searchType: 'checkbox',
    options: auditPayStatusOptions.filter((item) => item.value !== ''),
    lgspan: 12,
    span: 24
  },

  {
    name: 'odStatus',
    label: '订单状态',
    slot: true,
    minWidth: 104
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
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    hidden: true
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
    name: 'sendStatus',
    label: '物流状态',
    slot: true,
    info: '物流动态在每天00:00更新',
    minWidth: 90
  },
  {
    label: '下单时间',
    name: 'orderTime',
    minWidth: 146
  },
  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName',
    showOverflowTooltip: true,
    minWidth: 136,
    align:'left'
  },
  {
    name: 'cgName',
    label: '采购员',
    minWidth: 90
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 110
  }
]
