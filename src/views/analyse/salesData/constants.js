import { getOrderWeekTimeObj } from '@/utils'

export const columns = [
  {
    name: 'createTime',
    label: '项目审核通过时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8,
    value: getOrderWeekTimeObj().range
  },
  {
    name: 'deptId',
    label: '部门',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
  },
  {
    name: 'salesName',
    label: '姓名'
  },
  {
    name: 'projectTotalSalesPrice',
    label: '项目总销售额',
    sortable: 'custom'
  },
  {
    name: 'projectTotalDiscountProfit',
    label: '项目总利润',
    sortable: 'custom'
  },
  {
    name: 'groupBuyingSalesPrice',
    label: '集采销售额',
    sortable: 'custom'
  },
  {
    name: 'groupBuyingDiscountProfit',
    label: '集采利润',
    sortable: 'custom'
  },
  {
    name: 'boxSalesPrice',
    label: '礼券销售额',
    sortable: 'custom'
  },
  {
    name: 'boxDiscountProfit',
    label: '礼券预估利润',
    sortable: 'custom'
  },
  {
    name: 'projectOtherSalesPrice',
    label: '其他销售额'
  },
  {
    name: 'projectOtherDiscountProfit',
    label: '其他利润'
  }
]
