import { taskStatusOptions, tempTypeOptions } from '@/apis/sms/company'
export const columns = [
  {
    name: 'comTaskId',
    label: 'ID'
  },
  {
    name: 'tempName',
    label: '短信名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'taskTime',
    label: '定时时间'
  },
  {
    name: 'tempType',
    label: '短信类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: tempTypeOptions
  },
  {
    name: 'taskStatus',
    label: '任务状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: taskStatusOptions
  },
  {
    name: 'taskUserType',
    label: '企业成员类型',
    slot: true
  },
  {
    name: 'createTime',
    label: '更新时间'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
