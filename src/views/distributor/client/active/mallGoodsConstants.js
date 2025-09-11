import { goodsStatusOptions } from '@/apis/distributor/distributor'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 40
  },
  {
    name: 'goodsName',
    label: '商品名称',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input',
    width: 120,
    slot: true
  },
  {
    name: 'goodsName',
    label: '商品名称',
    width: 500
  },
  {
    name: 'mallGoodsStatus',
    label: '商城商品状态',
    slot: true,
    width: 120
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    search: true,
    options: goodsStatusOptions,
    searchType: 'select',
    width: 120
  },
  {
    name: 'distributorCostPrice',
    label: '供货价',
    width: 150
  },

  {
    name: 'mallGoodsPrice',
    label: '售价',
    width: 90
  },

  {
    name: 'goodsStock',
    label: '单品库存',
    search: true,
    searchType: 'input-range',
    width: 50
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },

  {
    name: 'sort',
    label: '排序',
    slot: true,
    width: 80
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 250
  }
]
