import { changeTypeOptions } from '@/apis/goods/changeRecord'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    width: 45
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    width: 140,
    slot: true,
    lgspan: 8,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    width: 400,
    showOverflowTooltip: true,
    lgspan: 8,
    align:'left'
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    hidden: true,
    searchType: 'input',
    lgspan: 8
  },
  {
    name: 'changeType',
    label: '变更类型',
    search: true,
    options: changeTypeOptions,
    searchType: 'select',
    width: 200,
    slot: true,
    lgspan: 8
  },
  {
    name: 'auditStatus',
    label: '审核状态',
    slot: true,
    width: 140,
    align: 'center'
  },

  {
    name: 'createBy',
    label: '申请人'
  },
  {
    name: 'applyRemark',
    label: '申请备注'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 8,
    width: 146
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 250,
    align: 'center'
  }
]
