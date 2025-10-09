export const columns = [
  {
    name: 'boxId',
    label: '券号',
    minWidth: 88
  },
  {
    name: 'boxShowName',
    label: '礼券名称',
    search: true,
    searchType: 'input',
    minWidth: 480,
    align:'left'
  },
  {
    name: 'boxId',
    label: '券号',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'boxTitle',
    label: '礼券标题',
    slot: true,
    minWidth: 210
  },
  {
    name: 'mallName',
    label: '关联商城',
    minWidth: 246,
    align:'left'
  },
  {
    name: 'boxUrl',
    label: '二维码',
    slot: true,
    minWidth: 110
  },
  {
    name: 'boxStatus',
    label: '状态',
    slot: true,
    minWidth: 110
  },
  {
    name: 'limitTime',
    label: '礼券有效期',
    minWidth: 150
  },
  {
    name: 'boxPrice',
    label: '总金额',
    minWidth: 110
  },

  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 150
  }
]
