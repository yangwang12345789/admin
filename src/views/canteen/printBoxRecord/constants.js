import { boxStatusOptions } from '@/apis/canteen/redeemCard'
import { canteenTypeOptions } from '@/apis/canteen/client'
export const columns = [
  {
    name: 'loginAccount',
    label: '打印账号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'canteenName',
    label: '食堂名称',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'canteenType',
    label: '食堂打卡类型',
    search: true,
    searchType: 'select',
    options: canteenTypeOptions,
    hidden: true
  },
  {
    name: 'boxId',
    label: '券号',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'boxPrintPrice',
    label: '打印金额',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'status',
    label: '状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: boxStatusOptions
  },
  {
    name: 'canteenName',
    label: '食堂名称',
    align:'left'
  },
  {
    name: 'canteenType',
    label: '食堂打卡类型',
    slot: true
  },
  {
    name: 'qrCodeUrl',
    label: '二维码',
    slot: true,
    width: 120
  },
  {
    name: 'loginAccount',
    label: '打印账号'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  }
]
