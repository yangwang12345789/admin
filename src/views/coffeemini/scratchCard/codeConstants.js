import {
  cardStatusOptions,
  canceledStatusOptions,
  awardLevelOptions
} from '@/apis/coffeemini/scratchCard'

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
    search: true,
    searchType: 'input-range',
    type: 'number',
    width: 150
  },
  {
    name: 'boxUrl',
    label: '二维码',
    slot: true,
    width: 120,
    hidden: true
  },

  {
    name: 'cardStatus',
    label: '卡券状态',
    slot: true,
    width: 120,
    search: true,
    searchType: 'select',
    options: cardStatusOptions
  },
  {
    name: 'canceledStatus',
    label: '作废状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: canceledStatusOptions,
    width: 120
  },
  {
    name: 'scratchOffAwardLevel',
    label: '奖项等级',
    slot: true,
    search: true,
    searchType: 'select',
    options: awardLevelOptions,
    width: 120
  },
  {
    name: 'bindNickname',
    label: '绑定用户昵称',
    width: 120,
    cardType: 2
  },
  {
    name: 'bindMobile',
    label: '绑定手机号',
    width: 120,
    cardType: 2
  },
  {
    name: 'cardRemark',
    label: '备注',
    width: 260,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'limitTime',
    label: '有效时间',
    width: 150
  },
  {
    name: 'activeTime',
    label: '激活时间',
    width: 150
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    width: 150,
    lgspan: 12
  },
  ,
  {
    name: 'cardRemark',
    label: '备注',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 100
  }
]
