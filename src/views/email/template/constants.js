import { tempTypeOptions, tempStatusOptions } from '@/apis/sms/company'

export const columns = [
  {
    name: 'emailTempName',
    label: '模板名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'isHaveParam',
    label: '是否需要参数',
    slot: true
  },
  {
    name: 'emailTempRemark',
    label: '模版备注',
    search: true,
    searchType: 'input'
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
