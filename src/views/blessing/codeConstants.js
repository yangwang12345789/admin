import { qrStatusOptions } from '@/apis/blessing/blessing'

export const columns = [
  {
    name: 'qrId',
    label: '祝福码ID'
  },
  {
    name: 'qrCode',
    label: 'code码',
    search: true,
    searchType: 'input',
    width: 200
  },
  {
    name: 'qrCodeUrl',
    label: '二维码',
    slot: true,
    width: 120
  },
  {
    name: 'qrStatus',
    label: '激活状态',
    slot: true,
    width: 120,
    search: true,
    searchType: 'select',
    options: qrStatusOptions
  },
  {
    name: 'useStatus',
    label: '使用状态',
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
    width: 150
  }
]
