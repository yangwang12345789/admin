import { statusOptions } from '@/apis/system/user'
export const columns = [
  {
    name: 'userId',
    label: '用户ID',
    minWidth: 150
  },
  {
    name: 'userNo',
    label: '编码',
    search: true,
    searchType: 'input',
    minWidth: 150
  },
  {
    name: 'username',
    label: '登录账号',
    minWidth: 150
  },
  {
    name: 'showname',
    label: '用户名',
    minWidth: 144,
    search: true,
    searchType: 'input'
  },
  {
    name: 'deptName',
    label: '所属部门',
    search: true,
    searchType: 'input',
    minWidth: 200
  },
  {
    name: 'mobile',
    label: '手机号码',
    minWidth: 120
  },
  {
    name: 'email',
    label: '邮箱',
    minWidth: 280
  },
  {
    name: 'status',
    label: '状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: statusOptions,
    minWidth: 120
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
    minWidth: 160
  }
]
