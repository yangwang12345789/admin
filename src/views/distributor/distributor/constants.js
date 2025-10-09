import { statusOptions } from '@/apis/distributor/distributor'
import { querySalesManByName } from '@/apis/project/customer'

export const columns = [
  {
    label: '分销商名称',
    name: 'distributorName',
    search: true,
    searchType: 'input',
    align:'left'
  },
  {
    label: '分销商标签',
    name: 'distributorLabel',
    search: true,
    searchType: 'input'
  },

  {
    name: 'contact',
    label: '联系人'
  },
  {
    name: 'mobile',
    label: '手机号',
    width: 150
  },

  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'autocomplete',
    searchKey: 'userId',
    width: 80,
    attrs: {
      suggestionsApi: querySalesManByName,
      searchKey: 'name',
      valueKey: 'userId',
      nameKey: 'showname'
    }
  },
  {
    name: 'status',
    label: '状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: statusOptions
  },
  {
    name: 'createTime',
    label: '创建时间',
    width: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 230
  }
]
