import { activeFloorOptions } from '@/apis/gift/coupon'

export const columns = [
  {
    name: 'activeName',
    label: '活动名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'activeImg',
    label: '活动图片',
    slot: true
  },
  {
    name: 'activeFloor',
    label: '活动位置',
    slot: true,
    search: true,
    searchType: 'select',
    options: activeFloorOptions
  },
  {
    name: 'activeJump',
    label: '活动跳转',
    slot: true
  },
  {
    name: 'activeStatus',
    label: '活动状态',
    slot: true
  },
  {
    name: 'sort',
    label: '排序',
    slot: true
  },
  {
    name: 'createTime',
    label: '关联时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 160
  }
]
