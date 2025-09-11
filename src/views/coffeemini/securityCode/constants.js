export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'batchNo',
    label: '批次号',
    search: true,
    searchType: 'input'
  },

  {
    name: 'businessName',
    label: '业务名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'allNum',
    label: '总数量'
  },
  {
    name: 'usedNum',
    label: '已使用数量'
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
    width: 170
  }
]
