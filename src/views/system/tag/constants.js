import { activeFloorOptions } from '@/apis/gift/coupon'

export const columns = [
  {
    name: 'itemId',
    label: '编号'
  },
  {
    name: 'itemValue',
    label: '字典项',
    search: true,
    searchType: 'input'
  },
  {
    name: 'sort',
    label: '排序'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 160
  }
]
