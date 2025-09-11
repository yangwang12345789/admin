import { emailSendStatusOptions } from '@/apis/email/send'
export const columns = [
  {
    name: 'emailName',
    label: '邮件名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'emailSubject',
    label: '邮件主题'
  },
  {
    name: 'emailTempName',
    label: '邮件模版'
  },
  {
    name: 'sendFromEmail',
    label: '发送人',
    search: true,
    searchType: 'input',
    width: 190
  },
  {
    name: 'sendToEmail',
    label: '接收人',
    search: true,
    searchType: 'input'
  },
  {
    name: 'emailSendContent',
    label: '邮件内容',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'emailSubject',
    label: '邮件主题',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'emailSendStatus',
    label: '发送状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: emailSendStatusOptions
  },
  {
    name: 'createTime',
    label: '发送时间'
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
    width: 150
  }
]
