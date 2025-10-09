import { goodsTypeOptions } from '@/apis/gift/coupon'
import { getOrderYearTimeObj } from '@/utils'
import {
  orderSourceOptions,
  refundStatusOptions,
  accountTypeOptions,
  orderStatusOptions
} from '@/apis/order/order'

export const columns = [
  {
    name: 'odNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 205,
    align:'left'
  },
  {
    name: 'deliveryGoodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input',
    minWidth: 115,
    align:'left'
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    search: true,
    searchType: 'input',
    minWidth: 264,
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
    searchType: 'date-time-range-2',
    value: getOrderYearTimeObj().range,
    lgspan: 12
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
    name: 'odNum',
    label: '发货数量',
    minWidth: 72
  },
  {
    name: 'goodsType',
    label: '商品类型',
    search: true,
    options: goodsTypeOptions,
    searchType: 'select',
    slot: true,
    minWidth: 72
  },
  {
    name: 'projectNo',
    label: '项目编码',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'name',
    label: '收货人',
    minWidth: 75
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
    minWidth: 80
  },

  {
    name: 'accountType',
    label: '账号类型',
    slot: true,
    minWidth: 75
  },
  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName',
    showOverflowTooltip: true,
    minWidth: 210,
    align:'left'
  },
  {
    name: 'orderTime',
    label: '下单时间',
    minWidth: 149
  },
  {
    name: 'cgName',
    label: '采购员',
    minWidth: 70
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 120
  }
]
