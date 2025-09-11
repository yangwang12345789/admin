import { locationOptions } from '@/apis/web/web'

export const columns = [
  {
    name: 'location',
    label: 'banner位置',
    slot: true,
    search: true,
    searchType: 'select',
    options: locationOptions
  },
  {
    name: 'webImg',
    label: '图片',
    slot: true
  },
  {
    name: 'sort',
    label: '排序'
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
    width: 150
  }
]
