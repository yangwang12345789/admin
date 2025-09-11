export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'boxId',
    label: '券号',
    search: true,
    searchType: 'input-range'
  },

  {
    name: 'boxCode',
    label: 'code码'
  },
  {
    name: 'boxStatus',
    label: '状态',
    slot: true
  },

  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8
  }
]
