import { querySalesManByName } from '@/apis/project/customer'
export const columns = [
  {
    name: 'cusName',
    label: '客户名称',
    search: true,
    searchType: 'input',
    minWidth: 488
  },
  {
    name: 'contact',
    label: '客户联系人',
    minWidth: 167
  },
  {
    name: 'cusMobile',
    label: '客户手机号',
    search: true,
    searchType: 'input',
    minWidth: 168
  },
  {
    name: 'cusEmail',
    label: '客户邮箱',
    minWidth: 246
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    minWidth: 222
  },
  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'autocomplete',
    searchKey: 'userId',
    attrs: {
      suggestionsApi: querySalesManByName,
      searchKey: 'name',
      valueKey: 'userId',
      nameKey: 'showname'
    },
    minWidth: 148
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 200
  }
]
