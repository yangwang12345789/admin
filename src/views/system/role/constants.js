export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 60,
    hidden: true
  },

  {
    name: 'roleName',
    label: '角色名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'deptName',
    label: '所属部门'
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
    name: 'sort',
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
