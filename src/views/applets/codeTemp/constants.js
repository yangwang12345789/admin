export const columns = [
  {
    name: 'codeTempName',
    label: '礼物支票名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'miniCodeCount',
    label: '数量'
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
