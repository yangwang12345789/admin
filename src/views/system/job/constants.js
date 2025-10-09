export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'jobId',
    label: '任务ID'
  },
  {
    name: 'beanName',
    label: '执行bean名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'cronExpression',
    label: 'corn表达式'
  },
  {
    name: 'methodName',
    label: '执行方法名称',
    showOverflowTooltip: true
  },
  {
    name: 'params',
    label: '参数'
  },
  {
    name: 'status',
    label: '状态',
    slot: true
  },
  {
    name: 'remark',
    label: '备注',
    showOverflowTooltip: true,
    align:'left'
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
    width: 150
  }
]
