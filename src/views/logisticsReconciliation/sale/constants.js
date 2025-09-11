export const columns = [
  {
    name: 'jkyOrderNo',
    label: '订单编号',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 8
  },
  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 8
  },
  {
    name: 'clientName',
    label: '客户名称',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 8
  },
  {
    name: 'channel',
    label: '渠道名称',
    search: true,
    searchType: 'input-range',
    span: 8,
    lgspan: 8
  },
  {
    name: 'sendNo',
    label: '物流单号',
    search: true,
    searchType: 'input-range',
    span: 8,
    lgspan: 8
  },
  {
    name: 'orderTime',
    label: '订单时间',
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
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
