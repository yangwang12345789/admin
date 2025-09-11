import { boxStatusOptions, usedStatusOptions, boxFromOptions } from '@/apis/gift/giftCard'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 50
  },

  {
    name: 'boxId',
    label: '券号',
    minWidth: 80,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'boxCode',
    label: 'code码',
    search: true,
    searchType: 'input',
    minWidth: 200
  },
  {
    name: 'boxUsablePrice',
    label: '余额',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'boxUrl',
    label: '二维码',
    slot: true,
    minWidth: 100
  },
  {
    name: 'boxFrom',
    label: '礼券来源',
    slot: true,
    minWidth: 80
  },
  {
    name: 'usedStatus',
    label: '使用状态',
    slot: true,
    minWidth: 80
  },
  {
    name: 'limitTime',
    label: '礼券有效日期',
    minWidth: 146
  },
  {
    name: 'boxInitPrice',
    label: '初始金额',
    minWidth: 175
  },
  {
    name: 'boxPrice',
    label: '礼券面值',
    minWidth: 75
  },
  {
    name: 'boxUsablePrice',
    label: '当前余额',
    minWidth: 75
  },
  {
    name: 'boxStatus',
    label: '状态',
    slot: true,
    minWidth: 75
  },
  {
    name: 'activeTime',
    label: '激活/关闭时间',
    minWidth: 146
  },
  {
    name: 'previewBoxUrl',
    label: '预览二维码',
    slot: true,
    minWidth: 120
  },
  {
    name: 'boxRemark',
    label: '礼券备注',
    minWidth: 220
  },
  {
    name: 'boxStatus',
    label: '礼券状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: boxStatusOptions
  },
  {
    name: 'usedStatus',
    label: '使用状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: usedStatusOptions
  },
  {
    name: 'boxFrom',
    label: '礼券来源',
    hidden: true,
    search: false,
    searchType: 'select',
    options: boxFromOptions
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 146
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 100
  }
]
