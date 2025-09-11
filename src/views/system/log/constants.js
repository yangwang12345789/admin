export const columns = [
  {
    name: 'id',
    label: 'ID'
  },
  {
    name: 'username',
    label: '用户名',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 5
  },
  {
    name: 'operation',
    label: '用户操作',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 5
  },
  {
    name: 'method',
    label: '请求方法',
    showOverflowTooltip: true
  },
  {
    name: 'params',
    label: 'Params',
    slot: true,
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    span: 8,
    lgspan: 5
  },
  {
    name: 'time',
    label: '执行时长(毫秒)'
  },
  {
    name: 'ip',
    label: 'IP地址'
  },
  {
    name: 'createDate',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    width: 150,
    span: 8,
    lgspan: 7
  }
]
