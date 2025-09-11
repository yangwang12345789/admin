export const columns = [
  {
    name: 'cidName',
    label: '分类名称',
    search: true,
    searchType: 'input',
    align: 'left'
  },
  {
    name: 'type',
    label: '分类级别',
    slot: true
  },
  {
    name: 'cidUrl',
    label: '图片',
    slot: true
  },
  {
    name: 'sort',
    label: '排序',
    slot: true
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
    width: 260
  }
]
