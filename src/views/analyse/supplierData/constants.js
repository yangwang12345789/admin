import { getOrderWeekTimeObj } from '@/utils'

export const columns = [
  {
    name: 'createTime',
    label: '下单时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8,
    value: getOrderWeekTimeObj().range
  },
  {
    name: 'supName',
    label: '供应商名称',
    hasPermi: 'project:detail:supName',
    search: true,
    searchType: 'input'
  },
  {
    name: 'totalInPrice',
    label: '单品总结算价',
    sortable: 'custom'
  },
  {
    name: 'beforeDiscountProfit',
    label: '单品利润(折扣前)',
    sortable: 'custom'
  },
  {
    name: 'afterDiscountProfit',
    label: '单品利润(折扣后)',
    sortable: 'custom'
  },
  {
    name: 'totalSalesNum',
    label: '单品销售量',
    sortable: 'custom'
  },
  {
    name: 'allTotalInPrice',
    label: '全部总结算价'
  },
  {
    name: 'allTotalSalesNum',
    label: '全部销售量'
  },
  {
    name: 'complainOrderNum',
    label: '全部投诉订单量'
  },
  {
    name: 'cgName',
    label: '采购'
  }
]
