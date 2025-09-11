export const columns = [
  {
    name: 'cardNo',
    label: '卡号',
    search: true,
    searchType: 'input'
  },
  {
    name: 'limitTime',
    label: '有效日期'
  },
  {
    name: 'cardStatus',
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
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
