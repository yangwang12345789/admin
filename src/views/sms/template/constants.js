import { tempTypeOptions, tempStatusOptions } from '@/apis/sms/company'

export const columns = [
  {
    name: 'tempId',
    label: '模板ID'
  },
  {
    name: 'tempName',
    label: '模板名称',
    search: true,
    searchType: 'input',
    span: 5
  },
  {
    name: 'signName',
    label: '签名名称',
    search: true,
    searchType: 'input',
    span: 5
  },
  {
    name: 'tempType',
    label: '短信类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: tempTypeOptions,
    span: 5
  },
  {
    name: 'tempStatus',
    label: '审核状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: tempStatusOptions,
    span: 5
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
    width: 200
  }
]
