import { businessTypeOptions } from '@/apis/project/order'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },

  {
    name: 'projectName',
    label: '项目名称',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    hidden: true,
    search: true,
    searchType: 'input'
  },

  {
    name: 'changeContent',
    label: '变更内容',
    slot: true,
    width: 200,
    showOverflowTooltip: true
  },
  {
    name: 'projectNo',
    label: '项目编号/项目名称',
    slot: true,
    width: 300,
    showOverflowTooltip: true,
    align: 'left',
    showOverflowTooltip: true
  },
  {
    name: 'schemeDetail',
    label: '方案明细',
    slot: true,
    width: 200,
    showOverflowTooltip: true
  },
  {
    name: 'needGoodsPrice',
    label: '方案售价',
    width: 100
  },
  {
    name: 'beforeSchemeCostPrice',
    label: '变更前单份方案成本价',
    width: 100
  },
  {
    name: 'afterSchemeCostPrice',
    label: '变更后单份方案成本价',
    slot: true,
    width: 100
  },

  {
    name: 'auditStatus',
    label: '审核状态',
    slot: true
  },
  {
    name: 'applyName',
    label: '申请人',
    search: true,
    searchType: 'input',
    width: 80
  },
  {
    name: 'businessType',
    label: '业务类型',
    hidden: true,
    search: true,
    searchType: 'select',
    options: businessTypeOptions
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
