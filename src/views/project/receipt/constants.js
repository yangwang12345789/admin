export const columns = [
  {
    name: 'serialNumber',
    label: '项目序列号',
    search: true,
    searchType: 'input',
    width: 150
  },
  {
    name: 'projectName',
    label: '项目名称',
    search: true,
    searchType: 'input',
    width: 250
  },

  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    width: 140,
    showOverflowTooltip: true
  },
  {
    name: 'projectMoney',
    label: '项目总金额'
  },
  {
    name: 'paymentStatus',
    label: '收款状态',
    slot: true
  },
  {
    name: 'projectReceipt',
    label: '已收款金额'
  },
  {
    name: 'receiptTime',
    label: '收款时间',
    width: 150
  },
  {
    name: 'paymentDays',
    label: '项目账期',
    slot: true
  },

  {
    name: 'name',
    label: '客户名称'
  },
  {
    name: 'salesName',
    label: '销售'
  },
  {
    name: 'finAuditTime',
    label: '财务审核时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'createTime',
    label: '收款时间',
    hidden: true,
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
    width: 120
  }
]
