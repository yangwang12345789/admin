import { tempTypeOptions, logStatusOptions } from '@/apis/sms/company'
export const columns = [
  {
    name: 'id',
    label: 'ID'
  },
  {
    name: 'name',
    label: '接收人',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'mobile',
    label: '手机号',
    search: true,
    searchType: 'input'
  },
  {
    name: 'smsName',
    label: '短信名称'
  },
  {
    name: 'comCompany',
    label: '企业名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'smsType',
    label: '短信类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: tempTypeOptions
  },
  {
    name: 'status',
    label: '接收状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: logStatusOptions
  },
  {
    name: 'sendTime',
    label: '发送时间'
  },
  {
    name: 'createTime',
    label: '创建时间',
    hidden: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  }
]
