export const columns = [
  {
    name: 'authCode',
    label: '授权编码',
    search: true,
    searchType: 'input',
    minWidth: 120,
    align:'left'
  },
  {
    name: 'client',
    label: '客户名称',
    search: true,
    searchType: 'input',
    minWidth: 238,
    align:'left'
  },
  {
    name: 'contactName',
    label: '客户联系人',
    minWidth: 100
  },
  {
    name: 'contactMobile',
    label: '客户联系人电话',
    minWidth: 120
  },
  {
    name: 'authProduct',
    label: '授权产品',
    search: true,
    searchType: 'input',
    minWidth: 180,
    align:'left'
  },
  {
    name: 'authNature',
    label: '授权性质',
    search: true,
    searchType: 'input',
    minWidth: 100
  },
  {
    name: 'authRemark',
    label: '授权备注',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'authFileDTO',
    label: '授权书',
    slot: true,
    minWidth: 150
  },
  {
    name: 'promiseFileDTO',
    label: '客户承诺书',
    slot: true,
    minWidth: 150
  },
  {
    name: 'startAndEndTime',
    label: '授权日期（开始和结束）',
    minWidth: 180,
    slot: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    minWidth: 150
  },
  {
    name: 'authStartTime',
    label: '授权日期',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 150
  }
]
