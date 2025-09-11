import { noticeTypeOptions } from '@/apis/system/notice'

export const columns = [
  {
    name: 'noticeTitle',
    label: '消息标题',
    width: 230
  },
  {
    name: 'noticeType',
    label: '类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: noticeTypeOptions,
    width: 180
  },
  {
    name: 'content',
    label: '消息内容',
    showOverflowTooltip: true,
    slot: true
  },
  {
    name: 'noticeStatus',
    label: '状态',
    slot: true,
    width: 150
  },

  {
    name: 'createTime',
    label: '创建时间',
    width: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
