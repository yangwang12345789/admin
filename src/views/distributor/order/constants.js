import { orderStatusOptions } from '@/apis/order/order'
import { getOrderYearTimeObj } from '@/utils'
import { querySalesManByName } from '@/apis/project/customer'

export const columns = [
  {
    name: 'orderNo',
    label: '兑换订单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 210,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    minWidth: 216,
    align:'left'
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input',
    minWidth: 100,
    align:'left'
  },

  {
    name: 'orderNum',
    label: '兑换数量',
    minWidth: 80
  },

  {
    name: 'orderTotalPrice',
    label: '订单金额',
    minWidth: 80
  },
  {
    name: 'distributorCostPrice',
    label: '商品供货单价',
    minWidth: 110
  },
  {
    name: 'name',
    label: '收货人',
    minWidth: 80,
    search: true,
    searchType: 'input'
  },
  {
    name: 'convertOrderStatus',
    label: '订单状态',
    slot: true,
    minWidth: 100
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
    name: 'distributorName',
    label: '分销商',
    search: true,
    searchType: 'input',
    minWidth: 180,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'channelName',
    label: '渠道客户',
    search: true,
    searchType: 'input',
    minWidth: 150,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'autocomplete',
    searchKey: 'userId',
    minWidth: 80,
    attrs: {
      suggestionsApi: querySalesManByName,
      searchKey: 'name',
      valueKey: 'userId',
      nameKey: 'showname'
    }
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
