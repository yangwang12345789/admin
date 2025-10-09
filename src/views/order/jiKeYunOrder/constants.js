import { pushStatusOptions, orderStatusOptions } from '@/apis/order/order'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 46
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'odNo',
    label: '发货单号',
    search: true,
    searchType: 'input',
    minWidth: 224,
    align:'left'
  },
  {
    name: 'goodsNo',
    label: '发货商品编码',
    minWidth: 131,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '发货商品名称',
    minWidth: 346,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'odNum',
    label: '发货数量',
    minWidth: 75
  },
  {
    name: 'name',
    label: '收货人',
    minWidth: 77
  },
  {
    name: 'mobile',
    label: '手机号',
    minWidth: 103
  },
  {
    name: 'odStatus',
    label: '订单状态',
    slot: true,
    minWidth: 87
  },
  {
    name: 'tradeNo',
    label: '吉客云单号',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'pushStatus',
    label: '推送状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: pushStatusOptions,
    minWidth: 91
  },
  {
    name: 'odStatuses',
    label: '订单状态',
    hidden: true,
    search: true,
    searchType: 'checkbox',
    options: orderStatusOptions,
    lgspan: 9,
    span: 10
  },
  {
    name: 'tradeNo',
    label: '吉客云单号',
    minWidth: 139
  },
  {
    name: 'createTime',
    label: '推送时间',
    minWidth: 160
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 160,
    align: 'center'
  }
]
