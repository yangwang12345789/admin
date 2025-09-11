export const columns = [
  {
    name: 'operation',
    label: '用户操作'
  },
  {
    name: 'boxShowName',
    label: '礼券名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'boxId',
    label: '礼券券号',
    slot: true,
    search: true,
    searchType: 'input',
    type: 'number'
  },

  {
    name: 'operation',
    label: '用户操作',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'mallName',
    label: '商城名称'
  },
  {
    name: 'beforeLimitTime',
    label: '变更前有效期'
  },
  {
    name: 'afterLimitTime',
    label: '变更后有效期'
  },
  {
    name: 'remark',
    label: '备注'
  },
  {
    name: 'createTime',
    label: '创建时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2'
  }
]
