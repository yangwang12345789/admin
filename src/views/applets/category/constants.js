export const columns = [
  {
    name: 'name',
    label: '分类名称',
    align: 'left',
    search: true,
    searchType: 'input'
  },
  {
    name: 'type',
    label: '分类级别',
    slot: true
  },
  {
    name: 'categoryImg',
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
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 230
  }
]
