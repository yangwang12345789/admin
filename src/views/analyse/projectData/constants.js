import dayjs from 'dayjs'
export const columns = [
  {
    name: 'month',
    label: '时间',
    sortable: 'custom'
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
    name: 'totalBoxNum',
    label: '总礼券数(已激活)'
  },
  {
    name: 'totalBoxUsablePriceNum',
    label: '有余额礼券数'
  },
  {
    name: 'projectOtherSalesPrice',
    label: '其他销售额'
  },
  {
    name: 'projectOtherDiscountProfit',
    label: '其他利润'
  },
  {
    name: 'reportTime',
    label: '项目审核通过时间',
    hidden: true,
    search: true,
    searchType: 'date-year',
    value: dayjs().startOf('year').format('YYYY-MM-DD')
  }
]
