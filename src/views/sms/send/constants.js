export const columns = [
  {
    name: 'smsId',
    label: 'ID'
  },
  {
    name: 'mobile',
    label: '手机号',
    search: true,
    searchType: 'input',
    lgspan: 8,
    width: 150
  },
  {
    name: 'content',
    label: '短信内容',
    showOverflowTooltip: true,
    search: true,
    searchType: 'input',
    lgspan: 8,
    width: 750
  },

  {
    name: 'status',
    label: '发送状态',
    slot: true,
    search: true,
    options: [
      {
        value: '',
        label: '全部'
      },
      {
        value: 0,
        label: '待确认'
      },
      {
        value: 1,
        label: '成功'
      },
      {
        value: 2,
        label: '失败'
      }
    ],
    searchType: 'select',
    lgspan: 8
  },

  {
    name: 'fee',
    label: '计费条数'
  },
  {
    name: 'donetime',
    label: '发送时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 8,
    width: 150
  }
]
