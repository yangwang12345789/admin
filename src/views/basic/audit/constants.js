import { businessTypeOptions } from '@/apis/basic/audit'
export const columns = [
  {
    name: 'businessType',
    label: '业务类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: businessTypeOptions
  },
  {
    name: 'businessName',
    label: '业务名称'
  },
  {
    name: 'nodeName',
    label: '审核节点名称'
  },
  {
    name: 'dealWithUserNames',
    label: '用户'
  },
  {
    name: 'stepSort',
    label: '节点步骤'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 80
  }
]
