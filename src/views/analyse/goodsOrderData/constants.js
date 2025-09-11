import dayjs from 'dayjs'
export const columns = [
  {
    name: 'month',
    label: '时间',
    sortable: 'custom'
  },
  {
    name: 'goodsCount',
    label: '商品数'
  },
  {
    name: 'totalSalesNum',
    label: '销售量',
    sortable: 'custom'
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
    name: 'complainOrderNum',
    label: '投诉量'
  },
  {
    name: 'reportTime',
    label: '下单时间',
    hidden: true,
    search: true,
    searchType: 'date-year',
    value: dayjs().startOf('year').format('YYYY-MM-DD')
  }
]
