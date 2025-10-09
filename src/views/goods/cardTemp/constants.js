import { cardTypeOptions } from '@/apis/goods/cardTemp'
export const columns = [
  {
    name: 'cardName',
    label: '电子券名称',
    search: true,
    searchType: 'input',
    width: 400,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'cardType',
    label: '电子券类型',
    search: true,
    searchType: 'select',
    options: cardTypeOptions,
    width: 100,
    slot: true
  },
  {
    name: 'cardPrice',
    label: '金额'
  },
  {
    name: 'totalNum',
    label: '总数量'
  },
  {
    name: 'availableNum',
    label: '可用数量'
  },
  {
    name: 'cardRemark',
    label: '备注',
    width: 400,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    width: 150,
    lgspan: 12
  },
  {
    name: 'cardNo',
    label: '卡号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 220
  }
]
