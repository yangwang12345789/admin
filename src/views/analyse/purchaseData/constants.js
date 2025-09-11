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
