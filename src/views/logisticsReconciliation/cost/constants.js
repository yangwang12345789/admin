export const columns = [
  {
    name: 'sendName',
    label: '物流名称',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 8
  },
  {
    name: 'sendNo',
    label: '物流单号',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 8
  },
  {
    name: 'sendMoney',
    label: '物流费用',
    search: true,
    searchType: 'input-range',
    span: 8,
    lgspan: 8
  },

  {
    name: 'sendTime',
    label: '发货时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8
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
    name: 'billingTime',
    label: '物流账单时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
