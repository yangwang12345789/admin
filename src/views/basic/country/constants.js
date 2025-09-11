export const columns = [
  {
    name: 'zhCountryName',
    label: '国家中文名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'enCountryName',
    label: '国家英文名称'
  },
  {
    name: 'countryDetailImg',
    label: '图片',
    slot: true
  },
  {
    name: 'createTime',
    label: '创建时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
