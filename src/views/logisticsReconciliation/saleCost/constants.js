export const columns = [
  {
    name: 'jkyOrderNo',
    label: '订单编号',
    search: true,
    searchType: 'input'
  },
  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'clientName',
    label: '客户名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'channel',
    label: '渠道名称',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'sendNo',
    label: '物流单号',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'salesName',
    label: '业务员'
  },
  {
    name: 'sendMoney',
    label: '物流费用',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'orderTime',
    label: '订单时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'billingTime',
    label: '物流账单时间',
    hidden: true,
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
