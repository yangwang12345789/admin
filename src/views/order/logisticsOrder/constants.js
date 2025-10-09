import { goodsTypeOptions } from '@/apis/gift/coupon'
import { orderSourceOptions, accountTypeOptions, orderStatusOptions } from '@/apis/order/order'
import { getOrderYearTimeObj } from '@/utils'
export const columns = [
  {
    name: 'sendName',
    label: '物流名称',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'sendNo',
    label: '物流单号',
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
    name: 'odNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 220,
    align:'left'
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
    search: true,
    searchType: 'input',
    minWidth: 250,
    showOverflowTooltip: true,
    align:'left'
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
    label: '礼券编号',
    hidden: true,
    search: true,
    searchType: 'input'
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
    minWidth: 80
  },
  {
    name: 'sendName',
    label: '物流名称',
    minWidth: 100
  },
  {
    name: 'sendNo',
    label: '物流单号',
    minWidth: 150
  },

  {
    name: 'sendStatus',
    label: '物流状态',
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
    minWidth: 70
  },
  {
    name: 'orderTime',
    label: '下单时间',
    minWidth: 150
  },
  {
    name: 'sendTime',
    label: '发货时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 160,
    lgspan: 12
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 120
  }
]
