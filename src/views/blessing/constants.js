import { tplTypeOptions } from '@/apis/blessing/blessing'
export const columns = [
  {
    name: 'tplName',
    label: '模板名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'tplType',
    label: '模板类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: tplTypeOptions
  },
  {
    name: 'blessingCodeCount',
    label: '数量',
    width: 80
  },
  {
    name: 'remark',
    label: '备注',
    align:'left'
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
    width: 200
  }
]
