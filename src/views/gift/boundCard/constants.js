import { boxStatusOptions, usedStatusOptions, queryAllBoxTempByName } from '@/apis/gift/giftCard'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'boxId',
    label: '券号',
    search: true,
    searchType: 'input',
    slot: true,
    width: 87,
    type: 'number'
  },
  {
    name: 'boxCode',
    label: 'code码',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'boxShowName',
    label: '礼券名称',
    width: 234,
    search: true,
    showOverflowTooltip: true,
    searchType: 'autocomplete',
    searchKey: 'boxTempId',
    attrs: {
      suggestionsApi: queryAllBoxTempByName,
      searchKey: 'boxShowName',
      arrayKey: 'boxTempList',
      valueKey: 'boxTempId',
      nameKey: 'boxShowName'
    }
  },
  {
    name: 'mallName',
    label: '商城名称',
    width: 128,
    showOverflowTooltip: true
  },
  {
    name: 'boxStatus',
    label: '礼券状态',
    slot: true,
    width: 87,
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
    name: 'boxUrl',
    label: '二维码',
    slot: true,
    width: 100
  },
  {
    name: 'boxUsablePrice',
    label: '当前余额',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'limitTime',
    label: '礼券有效期',
    width: 150
  },
  {
    name: 'usedStatus',
    label: '使用状态',
    slot: true,
    width: 83
  },
  {
    name: 'boxInitPrice',
    label: '初始金额',
    width: 78
  },
  {
    name: 'boxPrice',
    label: '礼券面值',
    width: 78
  },
  {
    name: 'boxUsablePrice',
    label: '当前金额',
    width: 78
  },
  {
    name: 'projectNo',
    label: '项目编号',
    slot: true,
    search: true,
    width: 116,
    searchType: 'input',
    showOverflowTooltip: true
  },
  {
    name: 'createTime',
    label: '绑定时间',
    width: 150
  },
  {
    name: 'previewBoxUrl',
    label: '预览二维码',
    slot: true,
    width: 120
  },
  {
    name: 'boxRemark',
    label: '礼券备注',
    width: 220
  },
  {
    name: 'mobile',
    label: '手机号',
    search: true,
    searchType: 'input',
    width: 107
  },
  {
    name: 'mergeBoxIds',
    label: '合并来源券号',
    width: 108
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
