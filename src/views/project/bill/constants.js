export const columns = [
  {
    name: 'billHeader',
    label: '发票抬头',
    search: true,
    searchType: 'input'
  },
  {
    name: 'billMoney',
    label: '发票金额'
  },
  {
    name: 'taxNo',
    label: '单位税号',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'billType',
    label: '发票类型',
    hidden: true,
    search: true,
    searchType: 'input',
    options: []
  },
  {
    name: 'billStatus',
    label: '发票状态',
    slot: true,
    search: true,
    searchType: 'input',
    options: []
  },
  {
    name: 'billType',
    label: '发票类型',
    slot: true
  },
  {
    name: 'headerType',
    label: '发票抬头类型',
    slot: true
  },
  {
    name: 'invoiceTime',
    label: '开票时间'
  },
  {
    name: 'createTime',
    label: '创建时间',
    sloter: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
