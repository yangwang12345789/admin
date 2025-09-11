import { activeFloorOptions } from '@/apis/distributor/active'

export const columns = [
  {
    name: 'activeName',
    label: '活动名称',
    search: false,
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
    label: '创建时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 280
  }
]
