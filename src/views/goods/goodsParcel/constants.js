import { orderSplitTypeOptions } from '@/apis/goods/goods'

export const columns = [
  {
    name: 'goodsNo',
    label: '商品编码',
    minWidth: 180,
    slot: true,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    slot: true,
    minWidth: 600,
    align:'left'
  },
  {
    name: 'goodsSellPrice',
    label: '平台标准售价',
    minWidth: 101
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    hidden: true,
    searchType: 'input'
  },
  {
    name: 'cidOne',
    label: '一级分类',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
  },
  {
    name: 'cidTwo',
    label: '二级分类',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
  },
  {
    name: 'goodsSellPrice',
    label: '售价',
    search: true,
    hidden: true,
    searchType: 'input-range'
  },
  {
    name: 'goodsGroupOneSupPrice',
    label: '一件代发结算价',
    minWidth: 117
  },
  {
    name: 'goodsGroupOneCostPrice',
    label: '一件代发成本价',
    minWidth: 116
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    minWidth: 60
  },
  {
    name: 'goodsGroupStock',
    label: '单品库存',
    minWidth: 60
  },
  {
    name: 'categoryName',
    label: '商品分类',
    slot: true,
    minWidth: 150
  },

  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    minWidth: 150,
    lgspan: 12
  },

  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 120,
    align: 'center'
  }
]
