import { getOrderWeekTimeObj } from '@/utils'

export const columns = [
  {
    label: '分类名称',
    name: 'categoryName',
    align: 'left'
  },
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
    name: 'type',
    label: '分类级别',
    sort: true
  },
  {
    name: 'goodsCount',
    label: '单品商品数'
  },
  {
    name: 'totalSalesNum',
    label: '单品销量',
    sortable: 'custom'
  },
  {
    name: 'totalSalesPrice',
    label: '单品销售额',
    sortable: 'custom'
  },
  {
    name: 'beforeDiscountProfit',
    label: '利润(折扣前)',
    sortable: 'custom'
  },
  {
    name: 'afterDiscountProfit',
    label: '利润(折扣后)',
    sortable: 'custom'
  }
]
