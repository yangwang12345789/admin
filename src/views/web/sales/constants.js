export const columns = [
  {
    name: 'salesName',
    label: '销售名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'salesSaying',
    label: '销售语录'
  },
  {
    name: 'salesUrl',
    label: '图片',
    slot: true
  },
  {
    name: 'sort',
    label: '排序'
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
