export const columns = [
  {
    name: 'brandName',
    label: '品牌名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'brandUrl',
    label: '图片',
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
    width: 150
  }
]
