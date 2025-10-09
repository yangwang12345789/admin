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
    name: 'prepayOrderNo',
    label: '预付款单号',
    slot: true,
    search: true,
    searchType: 'input',
    minWidth: 205,
    align:'left'
  },
  {
    name: 'prepayOrderName',
    label: '预付款单名称',
    search: true,
    searchType: 'input',
    minWidth: 383,
    align:'left'
  },
  {
    name: 'purchaseOrderNo',
    label: '采购订单单号',
    search: true,
    searchType: 'input',
    minWidth: 199,
    showOverflowTooltip: true
  },

  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    minWidth: 128,
    showOverflowTooltip: true
  },
  {
    name: 'prepayPrice',
    label: '付款金额',
    minWidth: 97
  },

  {
    name: 'auditStatus',
    label: '状态',
    slot: true,
    minWidth: 119
  },

  {
    name: 'createBy',
    label: '申请人',
    search: true,
    searchType: 'input',
    minWidth: 94
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    minWidth: 184
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 150,
    align: 'left'
  }
]
