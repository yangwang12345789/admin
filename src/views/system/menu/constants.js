export const columns = [
  {
    name: 'name',
    label: '菜单名称',
    slot: true,
    align: 'left'
  },
  {
    name: 'icon',
    label: '图标',
    width: 100,
    slot: true
  },
  {
    name: 'orderNum',
    label: '排序',
    width: 100
  },
  {
    name: 'perms',
    label: '权限标识'
  },
  {
    name: 'component',
    label: '组件路径'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
