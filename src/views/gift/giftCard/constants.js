import { boxTypeOptions } from '@/apis/gift/giftCard'
export const columns = [
  {
    name: 'boxId',
    label: '券号',
    hidden: true,
    search: true,
    searchType: 'input',
    type: 'number'
  },
  {
    name: 'boxShowName',
    label: '礼券名称',
    search: true,
    searchType: 'input',
    minWidth: 368,
    slot: true,
    align:'left'
  },
  {
    name: 'boxType',
    label: '礼券类型',
    minWidth: 125,
    search: true,
    searchType: 'select',
    slot: true,
    options: boxTypeOptions
  },
  {
    name: 'boxCode',
    label: 'code码',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'boxTitle',
    label: '礼券标题',
    minWidth: 105
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    slot: true,
    showOverflowTooltip: true,
    minWidth: 133
  },
  {
    name: 'mallName',
    label: '关联商城',
    search: true,
    searchType: 'input',
    slot: true,
    minWidth: 266,
    align:'left'
  },

  {
    name: 'overdueMallStatus',
    label: '逾期商城状态',
    slot: true,
    minWidth: 102
  },
  {
    name: 'boxTotalNum',
    label: '礼券总数量',
    minWidth: 86
  },
  {
    name: 'usablePriceNum',
    label: '有余额数量',
    minWidth: 88
  },
  {
    name: 'remark',
    label: '礼券备注',
    minWidth: 106,
    showOverflowTooltip: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    minWidth: 146,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 114
  }
]
