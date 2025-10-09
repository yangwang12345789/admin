import { accountStatusOptions } from '@/apis/canteen/account'
import { canteenTypeOptions } from '@/apis/canteen/client'
export const columns = [
  {
    name: 'canteenName',
    label: '食堂名称',
    search: true,
    searchType: 'input',
    minWidth: 300,
    align:'left'
  },
  {
    name: 'canteenType',
    label: '食堂打卡类型',
    search: true,
    searchType: 'select',
    options: canteenTypeOptions,
    slot: true,
    minWidth: 110
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    hidden: true
  },
  {
    name: 'canteenAddress',
    label: '食堂地址',
    minWidth: 310,
    align:'left'
  },
  {
    name: 'canteenContacts',
    label: '食堂联系人',
    minWidth: 100
  },
  {
    name: 'canteenMobile',
    label: '食堂电话',
    minWidth: 110
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    minWidth: 110
  },
  {
    name: 'boxValidTime',
    label: '卡券有效时长',
    unit: '月',
    minWidth: 110
  },
  {
    name: 'createTime',
    label: '创建时间',
    minWidth: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 330
  }
]
