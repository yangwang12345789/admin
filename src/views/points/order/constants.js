import { getOrderYearTimeObj } from '@/utils'
import { orderSourceOptions } from '@/apis/order/order'
import { goodsTypeOptions } from '@/apis/gift/coupon'
import { newConvertOrderStatusOptions } from '@/apis/order/redeemOrder'

export const columns = [
  {
    name: 'orderNo',
    label: '兑换单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 190,
    align:'left'
  },
  {
    name: 'exchangeGoodsNo',
    label: '兑换商品编码',
    search: true,
    searchType: 'input',
    minWidth: 150,
    align:'left'
  },
  {
    name: 'exchangeGoodsName',
    label: '兑换商品名称',
    search: true,
    searchType: 'input',
    minWidth: 350,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'orderNum',
    label: '兑换数量',
    minWidth: 85
  },
  {
    name: 'orderTotalPrice',
    label: '订单总价',
    minWidth: 85
  },
  {
    name: 'orderStatus',
    label: '兑换订单状态',
    slot: true,
    minWidth: 170
  },
  {
    name: 'goodsType',
    label: '商品类型',
    search: true,
    slot: true,
    options: goodsTypeOptions.filter((item) => item.value !== 2),
    searchType: 'select',
    minWidth: 120
  },

  {
    name: 'orderTime',
    label: '下单时间',
    search: true,
    value: getOrderYearTimeObj().range,
    searchType: 'date-time-range-2',
    lgspan: 12,
    hidden: true
  },
  {
    name: 'orderStatus',
    label: '兑换订单状态',
    hidden:true,
    search: true,
    searchType: 'radio',
    options: newConvertOrderStatusOptions,
    value:1,
    lgspan: 12,
    span: 24
  },
  {
    name: 'name',
    label: '收货人',
    search: true,
    searchType: 'input',
    minWidth: 80
  },
  {
    name: 'mobile',
    label: '手机号',
    search: true,
    searchType: 'input',
    minWidth: 120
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
