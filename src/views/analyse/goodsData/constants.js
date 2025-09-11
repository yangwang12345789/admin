import { getOrderWeekTimeObj } from '@/utils'

export const columns = [
  {
    name: 'goodsName',
    label: '商品名称(兑换商品名称)'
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
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input'
  },
  {
    name: 'totalSalesPrice',
    label: '销售额',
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
  },
  {
    name: 'totalSalesNum',
    label: '销售量',
    sortable: 'custom'
  },
  {
    name: 'avgGrossMargin',
    label: '平均毛利率'
  }
]
