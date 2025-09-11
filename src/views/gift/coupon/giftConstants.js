import { boxTypeOptions } from '@/apis/gift/giftCard'
export const columns = [
  {
    name: 'boxShowName',
    label: '礼券名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'boxType',
    label: '礼券类型',
    search: true,
    searchType: 'select',
    slot: true,
    options: boxTypeOptions
  },
  {
    name: 'boxTitle',
    label: '礼券标题'
  },
  {
    name: 'projectNo',
    label: '项目编号'
  },
  {
    name: 'mallName',
    label: '关联商城'
  },
  {
    name: 'mallType',
    label: '商城类型',
    hidden: true,
    slot: true
  },
  {
    name: 'overdueMallStatus',
    label: '逾期商城状态',
    slot: true
  },
  {
    name: 'boxTotalNum',
    label: '礼券总数量'
  },
  {
    name: 'usablePriceNum',
    label: '未使用数量'
  },
  {
    name: 'remark',
    label: '备注'
  },
  {
    name: 'createTime',
    label: '创建时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    span: 8
  }
]
