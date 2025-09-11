export const columns = [
  {
    name: 'salesName',
    label: '业务员',
    hidden: false
  },
  {
    name: 'channel',
    label: '渠道名称',
    hidden: true
  },
  {
    name: 'clientName',
    label: '客户名称',
    hidden: true
  },
  {
    name: 'totalSendFees',
    label: '物流费用'
  },
  {
    name: 'billingTime',
    label: '物流账单时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8
  }
]
