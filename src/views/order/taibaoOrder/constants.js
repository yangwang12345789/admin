import { taiBaoPushStatusListOptions, sendStatusOptions } from '@/apis/order/order'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 46
  },
  {
    name: 'orderNo',
    label: '兑换单号',
    search: true,
    searchType: 'input',
    minWidth: 196,
    align:'left'
  },
  {
    name: 'dakaId',
    label: '太保科技单号',
    search: true,
    searchType: 'input',
    minWidth: 103,
    align:'left'
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input',
    minWidth: 131,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    minWidth: 291,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'convertOrderStatus',
    label: '订单状态',
    slot: true,
    minWidth: 92
  },
  {
    name: 'pushStatus',
    label: '推送状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: taiBaoPushStatusListOptions,
    minWidth: 90
  },
  {
    name: 'mobile',
    label: '手机号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'latestPushStatus',
    label: '最新推送结果',
    slot: true,
    minWidth: 107
  },
  {
    name: 'latestPushTime',
    label: '最新推送时间',
    minWidth: 154
  },
  {
    name: 'sendStatus',
    label: '物流状态',
    slot: true,
    minWidth: 96
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    minWidth: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 150
  }
]
