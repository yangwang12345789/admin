export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'userId',
    label: '用户ID'
  },
  {
    name: 'userNo',
    label: '编码'
  },
  {
    name: 'userName',
    label: '登录账号',
    search: true,
    searchType: 'input'
  },
  {
    name: 'showName',
    label: '用户名',
    search: true,
    searchType: 'input'
  },
  {
    name: 'deptName',
    label: '所属部门'
  },
  {
    name: 'mobile',
    label: '手机号码'
  },
  {
    name: 'email',
    label: '邮箱'
  },
  {
    name: 'status',
    label: '状态',
    slot: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    showOverflowTooltip: true
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
