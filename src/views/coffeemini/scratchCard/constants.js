export const columns = [
  {
    name: 'cardTempName',
    label: '卡券名称',
    search: true,
    searchType: 'input',
    minWidth: 414,
    align:'left'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    slot: true,
    showOverflowTooltip: true,
    minWidth: 150
  },
  {
    name: 'allCardNum',
    label: '卡券总数量',
    minWidth: 105
  },
  {
    name: 'usedCardNum',
    label: '已核销数量',
    minWidth: 105
  },

  {
    name: 'cardNo',
    label: '券号',
    search: true,
    searchType: 'input',
    hidden: true,
    type: 'number'
  },

  {
    name: 'storeNames',
    label: '适用门店',
    slot: true,
    minWidth: 355,
    align:'left'
  },

  {
    name: 'remark',
    label: '备注',
    minWidth: 230,
    align:'left'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: false,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 170,
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 125
  }
]
