import { changeTypeOptions } from '@/apis/distributor/review'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    minWidth: 45
  },
  {
    name: 'changeType',
    label: '变更内容',
    slot: true,
    search: true,
    searchType: 'select',
    options: changeTypeOptions,
    minWidth: 100
  },

  {
    name: 'distributorName',
    label: '分销商名称',
    search: true,
    searchType: 'input',
    minWidth: 100,
    align:'left'
  },

  {
    name: 'channelName',
    label: '分销商客户',
    search: true,
    searchType: 'input',
    minWidth: 100,
    align:'left'
  },

  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input',
    minWidth: 100,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    minWidth: 350,
    align:'left'
  },

  {
    name: 'beforeDistributorCostPrice',
    label: '变更前商品供货价',
    minWidth: 80
  },

  {
    name: 'afterDistributorCostPrice',
    label: '变更后商品供货价',
    minWidth: 80
  },

  {
    name: 'beforeMallGoodsPrice',
    label: '变更前商品售价',
    minWidth: 80
  },
  {
    name: 'afterMallGoodsPrice',
    label: '变更后商品售价',
    minWidth: 80
  },

  {
    name: 'auditStatus',
    label: '审核状态',
    slot: true,
    align: 'center',
    minWidth: 100
  },

  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    minWidth: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    align: 'center',
    minWidth: 100
  }
]
