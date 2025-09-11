export const columns = [
  {
    name: 'cardIds',
    label: '卡券ID',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'operation',
    label: '用户操作',
    search: true,
    searchType: 'input'
  },
  {
    name: 'cardTempName',
    label: '卡券名称'
  },
  {
    name: 'cardIds',
    label: '卡券ID',
    showOverflowTooltip: true
  },
  {
    name: 'projectNo',
    label: '项目编号',
    width: 110,
    showOverflowTooltip: true
  },
  {
    name: 'beforeLimitTime',
    label: '变更前有效期'
  },
  {
    name: 'afterLimitTime',
    label: '变更后有效期'
  },
  {
    name: 'remark',
    label: '备注'
  },
  {
    name: 'createBy',
    label: '操作人'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8,
    hidden: true
  }
]
