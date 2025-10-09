import { verificationCardTypeOptions } from '@/apis/coffeemini/verificationCard'
import { awardLevelOptions } from '@/apis/coffeemini/scratchCard'

export const columns = [
  {
    name: 'cardNo',
    label: '卡号',
    search: true,
    searchType: 'input',
    type: 'number',
    minWidth: 136
  },
  {
    name: 'cardTempName',
    label: '卡券名称',
    search: true,
    searchType: 'input',
    minWidth: 246,
    align:'left'
  },
  {
    name: 'cardType',
    label: '卡券类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: verificationCardTypeOptions,
    minWidth: 139
  },
  {
    name: 'scratchOffAwardLevel',
    label: '奖项等级',
    slot: true,
    search: true,
    searchType: 'select',
    options: awardLevelOptions,
    width: 105
  },
  {
    name: 'exchangeGoodsName',
    label: '核销商品',
    minWidth: 302,
    align:'left'
  },
  {
    name: 'exchangeGoodsPrice',
    label: '商品售价',
    minWidth: 88
  },
  {
    name: 'exchangeSupPrice',
    label: '核销成本价',
    minWidth: 94
  },
  {
    name: 'storeName',
    label: '核销门店',
    search: true,
    searchType: 'input',
    minWidth: 158
  },
  {
    name: 'createBy',
    label: '操作人',
    search: true,
    searchType: 'input',
    minWidth: 120
  },

  {
    name: 'createTime',
    label: '核销时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    minWidth: 158
  },
  {
    name: 'operateResultStatus',
    label: '操作结果',
    slot: true,
    showOverflowTooltip: true,
    minWidth: 90
  }
]
