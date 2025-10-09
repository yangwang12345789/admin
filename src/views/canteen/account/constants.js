import { accountStatusOptions } from '@/apis/canteen/account'
export const columns = [
  {
    name: 'loginAccount',
    label: '食堂账号',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'canteenName',
    label: '食堂名称',
    search: true,
    searchType: 'input',
    align:'left'
  },
  {
    name: 'loginAccount',
    label: '食堂账号'
  },
  {
    name: 'availableMoney',
    label: '当前账户金额'
  },
  {
    name: 'totalAccountMoney',
    label: '累计账户金额'
  },
  {
    name: 'totalReceiveMoney',
    label: '累计回款金额'
  },
  {
    name: 'accountStatus',
    label: '账号状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: accountStatusOptions
  },
  {
    name: 'createTime',
    label: '创建时间',
    width: 146
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 100
  }
]
