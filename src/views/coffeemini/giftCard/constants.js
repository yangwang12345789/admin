import { cardTypeOptions } from '@/apis/coffeemini/giftCard'
export const columns = [
  {
    name: 'cardTempName',
    label: '礼物卡名称',
    search: true,
    searchType: 'input',
    align:'left'
  },

  {
    name: 'cardType',
    label: '礼物卡类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: cardTypeOptions
  },
  {
    name: 'giftNo',
    label: '礼物卡编号',
    search: true,
    hidden: true,
    searchType: 'input'
  },
  {
    name: 'giftCode',
    label: '礼物卡code',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'cardCount',
    label: '总数量'
  },
  {
    name: 'usedCount',
    slot: true,
    label: '未使用/已支付待录音/待领取/已完成',
    width: 300
  },
  {
    name: 'remark',
    label: '礼物卡备注',
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 200
  }
]
