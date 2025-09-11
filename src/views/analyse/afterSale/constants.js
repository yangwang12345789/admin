import { getOrderMonthTimeObj } from '@/utils'
export const columns = [
  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName'
  },
  {
    name: 'afterSalesTypeStr',
    label: '客诉类型'
  },
  {
    name: 'cgName',
    label: '采购'
  },
  {
    name: 'supTotalOrderNum',
    label: '全部订单数量'
  },
  {
    name: 'afterSaleNum',
    label: '客诉订单数量'
  },
  {
    name: 'complainRate',
    label: '客诉率'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  },
  {
    name: 'solveTime',
    label: '客诉完成时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    value: getOrderMonthTimeObj().range
  },
  {
    name: 'afterSalesType',
    label: '客诉类型',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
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
    name: 'cgName',
    label: '采购名称',
    hidden: true,
    search: true,
    searchType: 'input'
  }
]
