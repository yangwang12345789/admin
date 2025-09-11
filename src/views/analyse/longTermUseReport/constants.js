import { getOrderWeekTimeObj } from '@/utils'

export const columns = [
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input',
    span: 5
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    span: 5
  },
  {
    name: 'goodsTotalSalesNum',
    label: '商品销量'
  },
  {
    name: 'avgGrossRate',
    label: '平均毛利率'
  },
  {
    name: 'lastOrderTime',
    label: '最近订单时间'
  },
  {
    name: 'cgName',
    label: '采购'
  },
  {
    name: 'aAvgGrossRate',
    label: '平均毛利率',
    hidden: true,
    search: true,
    searchType: 'input-range',
    span: 5
  },
  {
    name: 'noOrderTimeType',
    label: '无订单时间',
    hidden: true,
    search: true,
    searchType: 'select',
    options: [
      { label: '不限时间', value: 5 },
      { label: '一个月无订单', value: 1 },
      { label: '三个月无订单', value: 2 },
      { label: '六个月无订单', value: 3 },
      { label: '12个月无订单', value: 4 }
    ],
    span: 5
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 180
  }
]
