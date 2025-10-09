import { giftCardStatusOptions, cardTypeOptions } from '@/apis/coffeemini/giftCard'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 50
  },

  {
    name: 'giftNo',
    label: '礼物卡编号',
    minWidth: 80,
    search: true,
    searchType: 'input'
  },
  {
    name: 'giftCode',
    label: '礼物卡code',
    search: true,
    searchType: 'input',
    minWidth: 200
  },

  {
    name: 'giftCardUrl',
    label: '二维码',
    slot: true,
    minWidth: 100
  },

  {
    name: 'cardType',
    label: '礼物卡类型',
    slot: true,
    minWidth: 75
  },

  {
    name: 'giftCardStatus',
    label: '激活状态',
    slot: true,
    minWidth: 120,
    search: true,
    searchType: 'select',
    options: giftCardStatusOptions
  },
  {
    name: 'activateTime',
    label: '激活/关闭时间',
    minWidth: 146
  },
  {
    name: 'useTime',
    label: '使用时间',
    minWidth: 146
  },

  {
    name: 'remark',
    label: '备注',
    minWidth: 220,
    align:'left'
  },
  {
    name: 'remark',
    label: '备注',
    hidden: true,
    search: true,
    searchType: 'input'
  },

  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 146,
    lgspan: 12
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 100
  }
]
