import { mallTypeOptions } from '@/apis/gift/coupon'

export const columns = [
  {
    name: 'mallName',
    label: '商城名称',
    search: true,
    searchType: 'input',
    minWidth: 723,
    align:'left'
  },
  {
    name: 'mallType',
    label: '商城类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: mallTypeOptions,
    minWidth: 126
  },
  {
    name: 'projectNoStr',
    label: '项目编号',
    slot: true,
    minWidth: 152,
    showOverflowTooltip: true
  },
  {
    name: 'goodsNum',
    label: '商品数量',
    minWidth: 87
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8,
    minWidth: 161
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 400
  }
]
