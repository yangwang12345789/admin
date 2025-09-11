import { coffeeUserTypeOptions } from '@/apis/coffeemini/user'

export const columns = [
  {
    name: 'nickname',
    label: '用户昵称',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 5
  },
  {
    name: 'mobile',
    label: '手机号码',
    search: true,
    searchType: 'input',
    span: 8,
    lgspan: 5
  },
  {
    name: 'usablePrice',
    label: '用户余额'
  },
  {
    name: 'userType',
    label: '用户类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: coffeeUserTypeOptions,
    span: 8,
    lgspan: 5
  },
  {
    name: 'birthday',
    label: '用户生日',
    slot: true
  },
  {
    name: 'userRemark',
    label: '用户备注'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    span: 8,
    lgspan: 7
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 170
  }
]
