import { getOrderWeekTimeObj } from '@/utils'
import { queryCustomerByName } from '@/apis/project/customer'

export const columns = [
  {
    name: 'createTime',
    label: '项目审核通过时间',
    hidden: true,
    search: true,
    searchType: 'date-range-2',
    span: 8,
    lgspan: 8,
    value: getOrderWeekTimeObj().range
  },
  {
    name: 'cusName',
    label: '客户名称',
    width: 140,
    search: true,
    searchType: 'autocomplete',
    searchKey: 'customerId',
    attrs: {
      suggestionsApi: queryCustomerByName,
      searchKey: 'cusName',
      valueKey: 'customerId',
      nameKey: 'cusName',
      arrayKey: 'customer',
      arrayKey: 'list'
    },
    showOverflowTooltip: true
  },
  {
    name: 'title',
    label: '',
    slot: true,
    width: 300
  },
  {
    name: 'time1',
    label: '',
    slot: true
  },
  {
    name: 'time2',
    label: '',
    slot: true
  }
]
