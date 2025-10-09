import { mallGoodsStatusOptions, spuUseTypeOptions, goodsTypeOptions } from '@/apis/gift/coupon'
import { goodsStatusOptions2 } from '@/apis/goods/goods'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 46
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
    minWidth: 111,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    minWidth: 250,
    align:'left'
  },
  {
    name: 'cidOne',
    label: '一级分类',
    hidden: true,
    search: true,
    searchType: 'select',
    options: []
  },
  {
    name: 'cidTwo',
    label: '二级分类',
    hidden: true,
    search: true,
    searchType: 'select',
    options: []
  },
  {
    name: 'goodsType',
    label: '商品类型',
    search: true,
    slot: true,
    options: goodsTypeOptions,
    searchType: 'select',
    minWidth: 74
  },

  {
    name: 'mallGoodsStatus',
    label: '商城商品状态',
    search: true,
    searchType: 'select',
    hidden: true,
    options: mallGoodsStatusOptions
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
    name: 'goodsStatus',
    label: '商品状态',
    search: true,
    hidden: true,
    options: goodsStatusOptions2,
    searchType: 'select'
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    minWidth: 58
  },
  {
    name: 'oneSupPrice',
    label: '一件代发结算价',
    minWidth: 73
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    minWidth: 74
  },
  {
    name: 'taxValue',
    label: '税点',
    unit: '%',
    minWidth: 47
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    minWidth: 60
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    search: true,
    searchType: 'input-range',
    minWidth: 56
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    hidden: true,
    search: true,
    searchType: 'input-range'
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
    search: false,
    searchType: 'input-range'
  },

  {
    name: 'categoryName',
    label: '商品分类',
    slot: true,
    minWidth: 78
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    minWidth: 82
  },

  {
    name: 'mallGoodsStatus',
    label: '商城商品状态',
    slot: true,
    minWidth: 100
  },
  {
    name: 'spuUseType',
    label: '商品用途',
    slot: true,
    minWidth: 80
  },
  {
    name: 'createTime',
    label: '关联时间',
    minWidth: 150
  },
  {
    name: 'goodsCreateTime',
    label: '创建时间/首次审核通过时间',
    minWidth: 160,
    slot: true
  },
  {
    name: 'sort',
    label: '排序',
    slot: true,
    minWidth: 100
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 120
  }
]
