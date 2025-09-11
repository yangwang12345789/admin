import { activeFloorOptions } from '@/apis/gift/coupon'

export const columns = [
  {
    name: 'activeName',
    label: '活动名称'
  },
  {
    name: 'activeImg',
    label: '活动图片',
    slot: true
  },
  {
    name: 'activeFloor',
    label: '活动位置',
    width: 100,
    slot: true,
    search: false,
    searchType: 'select',
    options: activeFloorOptions
  },
  {
    name: 'activeJump',
    label: '活动跳转',
    slot: true
  },
  {
    name: 'activeType',
    label: '活动类型',
    slot: true,
    hidden: true
  },
  {
    name: 'activeStatus',
    label: '活动状态',
    slot: true
  },
  {
    name: 'sort',
    label: '排序',
    width: 100,
    slot: true
  },
  {
    name: 'createTime',
    label: '关联时间',
    width: 160
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 230
  }
]
