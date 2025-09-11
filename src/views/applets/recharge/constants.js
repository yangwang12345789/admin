export const columns = [
  {
    name: 'rechargeTempName',
    label: '充值卡名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'cardCode',
    label: '充值卡卡号',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    width: 110,
    showOverflowTooltip: true
  },
  {
    name: 'customerName',
    label: '客户名称'
  },
  {
    name: 'cardPrice',
    label: '充值卡金额'
  },
  {
    name: 'totalCardCount',
    label: '充值卡总数量'
  },
  {
    name: 'unUsedCount',
    label: '未使用数量'
  },
  {
    name: 'remark',
    label: '备注'
  },
  {
    name: 'createTime',
    label: '创建时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
