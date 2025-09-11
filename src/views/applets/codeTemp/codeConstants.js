import { activateStatusOptions, useStatusOptions } from '@/apis/applets/code'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'codeId',
    label: '礼物支票ID'
  },
  {
    name: 'miniCode',
    label: 'miniCode码',
    search: true,
    searchType: 'input'
  },
  { name: 'boxUrl', label: '二维码', slot: true },
  {
    name: 'activateStatus',
    label: '激活状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: activateStatusOptions
  },
  {
    name: 'useStatus',
    label: '使用状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: useStatusOptions
  },
  {
    name: 'codeId',
    label: '礼物支票ID',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'limitTime',
    label: '有效时间'
  },
  {
    name: 'activateTime',
    label: '激活/关闭时间',
    width: 160
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8
  }
]
