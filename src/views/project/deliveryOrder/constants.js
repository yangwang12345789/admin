import { goodsTypeOptions } from '@/apis/gift/coupon'
import { getOrderYearTimeObj } from '@/utils'
import { orderSourceOptions, accountTypeOptions, orderStatusOptions } from '@/apis/order/order'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'odNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input',
    width: 210,
    align:'left'
  },
  // {
  //   name: 'purchaseOrderNo',
  //   label: '采购订单单号',
  //   search: true,
  //   searchType: 'input',
  //   width: 200,
  //   showOverflowTooltip: true
  // },
  {
    name: 'deliveryGoodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input',
    width: 150,
    align:'left'
  },
  {
    name: 'deliveryGoodsName',
    label: '发货商品名称',
    search: true,
    searchType: 'input',
    width: 250,
    showOverflowTooltip: true,
    align:'left'
  },

  {
    name: 'projectNo',
    label: '项目编码',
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
    name: 'goodsType',
    label: '商品类型',
    slot: true
  },

  {
    name: 'odNum',
    label: '发货数量'
  },
  {
    name: 'goodsOneSupPrice',
    label: '供货单价'
  },
  {
    name: 'name',
    label: '收货人',
    width: 100,
    showOverflowTooltip: true
  },
  {
    name: 'mobile',
    label: '手机号',
    width: 100,
    search: true,
    searchType: 'input'
  },

  {
    name: 'odStatus',
    label: '订单状态',
    slot: true
  },
  {
    name: 'sendStatus',
    label: '物流状态',
    slot: true
  },

  {
    name: 'accountType',
    label: '账号类型',
    slot: true
  },

  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName',
    width: 200,
    showOverflowTooltip: true
  },
  {
    name: 'orderTime',
    label: '下单时间',
    width: 150
  },
  {
    name: 'sendTime',
    label: '发货时间',
    width: 150
  },
  {
    name: 'cgName',
    label: '采购员'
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
    name: 'odStatuses',
    label: '订单状态',
    hidden: true,
    search: true,
    searchType: 'checkbox',
    options: orderStatusOptions.filter((item) => ![4, 5].includes(item.value))
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 100,
    align: 'center'
  }
]
