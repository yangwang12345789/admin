export const columns = [
  {
    name: 'comUserId',
    label: '成员ID'
  },
  {
    name: 'userName',
    label: '成员名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'userMobile',
    label: '成员手机号',
    search: true,
    searchType: 'input'
  },
  {
    name: 'birthday',
    label: '生日'
  },
  {
    name: 'userType',
    label: '成员类型',
    slot: true
  },
  {
    name: 'userRemark',
    label: '备注'
  },
  {
    name: 'createTime',
    label: '更新时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
