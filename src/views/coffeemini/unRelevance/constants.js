export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },

  {
    name: 'cardNo',
    label: '券号',
    width: 300,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'cardCode',
    label: 'code码',
    search: true,
    searchType: 'input',
    width: 300
  },

  {
    name: 'cardType',
    label: '卡券类型',
    slot: true
  },
  {
    name: 'cardPrice',
    label: '卡券面值'
  },

  {
    name: 'cardStatus',
    label: '卡券状态',
    slot: true
  },

  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    width: 150,
    span: 8,
    lgspan: 8
  }
]
