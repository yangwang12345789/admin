import { channelStatusOptions } from '@/apis/distributor/client'
import { querySalesManByName } from '@/apis/project/customer'

export const columns = [
  {
    label: '渠道号',
    name: 'channelNo',
    minWidth: 100
  },
  {
    name: 'channelName',
    label: '渠道客户名称',
    search: true,
    searchType: 'input',
    minWidth: 350,
    align:'left'
  },
  {
    label: '客户标签',
    name: 'channelLabel',
    search: true,
    searchType: 'input',
    minWidth: 100
  },

  {
    name: 'distributorName',
    label: '分销商名称',
    search: true,
    searchType: 'input',
    minWidth: 200,
    align:'left'
  },
  {
    name: 'channelUrl',
    label: '渠道链接',
    slot: true,
    minWidth: 350
  },

  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'autocomplete',
    searchKey: 'userId',
    hidden: true,
    attrs: {
      suggestionsApi: querySalesManByName,
      searchKey: 'name',
      valueKey: 'userId',
      nameKey: 'showname'
    }
  },
  {
    name: 'channelStatus',
    label: '状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: channelStatusOptions,
    minWidth: 100
  },
  {
    name: 'createTime',
    label: '创建时间',
    minWidth: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 300
  }
]
