import { mallGoodsStatusOptions, spuUseTypeOptions } from '@/apis/gift/coupon'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    reserveSelection: true,
    width: 45
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    width: 120,
    search: true,
    searchType: 'input'
  },

  {
    name: 'goodsName',
    label: '商品名称'
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    width: 60,
    search: true,
    searchType: 'input-range'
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
    name: 'spuUseType',
    label: '商品用途',
    search: true,
    hidden: true,
    options: spuUseTypeOptions,
    searchType: 'select'
  },

  {
    name: 'mallGoodsStatus',
    label: '小程序商品状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: mallGoodsStatusOptions
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    width: 100
  },

  {
    name: 'grossMargin',
    label: '毛利率',
    width: 80
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    width: 60,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'categoryName',
    label: '商品分类',
    slot: true,
    width: 100
  },

  {
    name: 'createTime',
    label: '关联时间',
    width: 146
  },
  {
    name: 'mallGoodsStatus',
    label: '小程序商品状态',
    slot: true,
    width: 120
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    hidden: true,
    search: true,
    searchType: 'input-range',
    isInt: false
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    hidden: true,
    search: true,
    searchType: 'input-range'
  }
]
