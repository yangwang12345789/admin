import { boxStatusOptions, usedStatusOptions } from '@/apis/gift/giftCard'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'canteenName',
    label: '食堂名称',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'boxId',
    label: '券号',
    search: true,
    searchType: 'input-range',
    align:'left'
  },
  {
    name: 'boxShowName',
    label: '礼券名称',
    width: 150,
    align:'left'
  },
  {
    name: 'boxTitle',
    label: '礼券标题'
  },
  {
    name: 'canteenName',
    label: '食堂名称',
    width: 150,
    align:'left'
  },
  {
    name: 'canteenType',
    label: '食堂打卡类型',
    slot: true,
    width: 120
  },
  {
    name: 'boxUrl',
    label: '二维码',
    slot: true
  },
  {
    name: 'previewBoxUrl',
    label: '预览二维码',
    slot: true,
    width: 120
  },
  {
    name: 'boxStatus',
    label: '礼券状态',
    slot: true
  },
  {
    name: 'limitTime',
    label: '礼券有效期',
    width: 150
  },
  {
    name: 'usedStatus',
    label: '使用状态',
    slot: true
  },
  {
    name: 'boxInitPrice',
    label: '初始金额'
  },
  {
    name: 'boxPrice',
    label: '总金额'
  },
  {
    name: 'boxRemark',
    label: '礼券备注'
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
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    width: 150
  },
  {
    name: 'boxPrice',
    label: '礼券总金额',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'boxUsablePrice',
    label: '礼券余额',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 100,
    align: 'center'
  }
]
