export const columns = [
  {
    name: 'comId',
    label: '企业ID'
  },
  {
    name: 'comCompany',
    label: '企业名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'comName',
    label: '联系人',
    search: true,
    searchType: 'input'
  },
  {
    name: 'userCount',
    label: '成员数量'
  },
  {
    name: 'birthdayCount',
    label: '当月生日量'
  },
  {
    name: 'createTime',
    label: '创建时间'
  },
  {
    name: 'limitTime',
    label: '服务有效期'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
