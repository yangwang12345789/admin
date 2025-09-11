import { generateStatusOptions } from '@/apis/project/giftBuild'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'applyNo',
    label: '申请编号',
    slot: true,
    width: 120
  },
  {
    name: 'projectName',
    label: '项目名称',
    search: true,
    searchType: 'input',
    width: 250,
    showOverflowTooltip: true
  },
  {
    name: 'serialNumber',
    label: '项目序列号',
    search: true,
    searchType: 'input',
    width: 150
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    width: 140,
    showOverflowTooltip: true
  },
  {
    name: 'projectMoney',
    label: '项目总金额'
  },
  {
    name: 'needBoxNum',
    label: '礼券需求数量'
  },
  {
    name: 'generateBoxNum',
    label: '实际生成数量'
  },
  {
    name: 'auditStatus',
    label: '状态',
    slot: true
  },
  {
    name: 'generateStatus',
    label: '生成状态',
    slot: true,
    search: true,
    searchType: 'select',
    options: generateStatusOptions
  },
  {
    name: 'applyName',
    label: '申请人'
  },
  {
    name: 'goodsCreateTime',
    label: '创建时间/首次审核通过时间',
    width: 160,
    slot: true
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
