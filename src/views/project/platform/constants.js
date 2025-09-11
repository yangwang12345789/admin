export const columns = [
  {
    name: 'platformName',
    label: '平台名称',
    search: true,
    searchType: 'input',
    minWidth: 638
  },
  {
    name: 'contact',
    label: '平台联系人',
    minWidth: 167
  },
  {
    name: 'platformMobile',
    label: '平台手机号',
    search: true,
    searchType: 'input',
    minWidth: 168
  },
  {
    name: 'email',
    label: '平台邮箱',
    minWidth: 246
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8,
    minWidth: 184
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 250
  }
]
