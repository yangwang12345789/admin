import {
  giftCardStatusOptions,
  cardTypeOptions,
  useStatusOptions
} from '@/apis/coffeemini/giftCard'
export const columns = [
  {
    name: 'giftNo',
    label: '礼物卡编号',
    minWidth: 200,
    search: true,
    searchType: 'input',
    align:'left'
  },
  {
    name: 'giftCode',
    label: '礼物卡code',
    search: true,
    searchType: 'input',
    minWidth: 200,
    align:'left'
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
    search: true,
    searchType: 'select',
    options: cardTypeOptions,
    minWidth: 150
  },

  {
    name: 'giftCardStatus',
    label: '激活状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: giftCardStatusOptions,
    minWidth: 150
  },

  {
    name: 'useStatus',
    label: '使用状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: useStatusOptions,
    minWidth: 150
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
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 146
  }
]
