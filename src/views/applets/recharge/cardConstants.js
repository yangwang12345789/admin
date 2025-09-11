import { cardStatusOptions } from '@/apis/applets/recharge'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'cardCode',
    label: '充值卡号',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'cardStatus',
    label: '充值卡状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: cardStatusOptions
  },
  {
    name: 'activeTime',
    label: '激活/关闭时间',
    width: 160
  },
  {
    name: 'limitTime',
    label: '有效期'
  },
  {
    name: 'mobile',
    label: '绑定手机号'
  },
  {
    name: 'useTime',
    label: '绑定时间'
  },
  {
    name: 'cardRemark',
    label: '备注'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 8
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
