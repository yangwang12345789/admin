import { getOrderWeekTimeObj } from '@/utils'

export const columns = [
  {
    name: 'createTime',
    label: '时间',
    hidden: true,
    search: true,
    searchType: 'date-range-2',
    span: 8,
    lgspan: 8,
    value: getOrderWeekTimeObj().range
  },
  {
    name: 'projectNo',
    label: '项目编号',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'top',
    label: '',
    slot: true
  },
  {
    name: 'bottom',
    label: '',
    slot: true
  }
]
