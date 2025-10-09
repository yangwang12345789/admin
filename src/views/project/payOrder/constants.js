import { goodsTypeOptions } from '@/apis/gift/coupon'
import {
  auditPayStatusOptions,
  orderSourceOptions,
  refundStatusOptions,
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
    minWidth: 183,
    align:'left'
  },
  {
    name: 'auditPayStatus',
    label: '对账状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: auditPayStatusOptions
  },
  {
    name: 'odStatuses',
    label: '订单状态',
    hidden: true,
    search: true,
    searchType: 'checkbox',
    options: orderStatusOptions.filter((item) => ![4, 5].includes(item.value)),
    lgspan: 6,
    span: 24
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
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    minWidth: 256,
    showOverflowTooltip: true,
    align:'left'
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
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    minWidth: 120,
    showOverflowTooltip: true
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
    name: 'goodsType',
    label: '商品类型',
    search: true,
    hidden: true,
    options: goodsTypeOptions.filter((item) => item.value !== 1),
    searchType: 'select'
  },
  {
    name: 'orderNo',
    label: '兑换单号',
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
    minWidth: 78
  },
  {
    name: 'goodsOneSupPrice',
    label: '供货单价',
    minWidth: 85
  },
  {
    name: 'goodsTaxValue',
    label: '税点',
    unit: '%',
    minWidth: 78
  },

  {
    name: 'auditPayStatus',
    label: '对账状态',
    slot: true,
    minWidth: 146
  },
  {
    name: 'orderStatus',
    label: '订单状态',
    slot: true,
    minWidth: 100
  },

  {
    name: 'sendStatus',
    label: '物流状态',
    hidden: true,
    info: '物流动态在每天00:00更新'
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
    minWidth: 204,
    showOverflowTooltip: true
  },
  {
    name: 'cgName',
    label: '采购员',
    minWidth: 92
  },
  {
    name: 'deliveryGoodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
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
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 150,
    align: 'center'
  }
]
