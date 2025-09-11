export const columns = [
  {
    name: 'deptId',
    label: '部门ID'
  },
  {
    name: 'name',
    label: '部门名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'orderNum',
    label: '排序'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
