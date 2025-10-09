import {
  orderTypeOptions,
  generateStatusOptions,
  orderSourceOptions
} from '@/apis/project/purchaseOrder'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 46
  },

  {
    name: 'purchaseOrderNo',
    label: '采购订单单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 225,
    align:'left'
  },
  {
    name: 'purchaseOrderName',
    label: '采购订单名称',
    search: true,
    searchType: 'input',
    minWidth: 374,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    minWidth: 140,
    showOverflowTooltip: true
  },
  {
    name: 'totalCostPrice',
    label: '总成本价',
    minWidth: 102
  },
  {
    name: 'totalGoodsNum',
    label: '总数量',
    minWidth: 90
  },
  {
    name: 'purchaseOrderStatus',
    label: '状态',
    slot: true,
    minWidth: 112
  },
  {
    name: 'generateDeliveryOrderStatus',
    label: '发货订单生成状态',
    minWidth: 136,
    slot: true,
    search: true,
    searchType: 'select',
    options: generateStatusOptions
  },

  {
    name: 'createBy',
    label: '创建人',
    minWidth: 110
  },

  {
    name: 'projectNo',
    label: '项目编码',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 150,
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 120,
    align: 'left'
  }
]
