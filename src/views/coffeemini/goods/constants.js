import { spuUseTypeOptions, goodsTypeOptions, mallGoodsStatusOptions } from '@/apis/gift/coupon'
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
    name: 'goodsNo',
    label: '商品编码',
    minWidth: 114,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    minWidth: 374,
    search: true,
    searchType: 'input',
    align:'left'
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    hidden: true,
    search: true,
    searchType: 'input'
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
    name: 'goodsType',
    label: '商品类型',
    search: true,
    slot: true,
    options: goodsTypeOptions,
    searchType: 'select',
    minWidth: 71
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
    options: mallGoodsStatusOptions,
    searchType: 'select'
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    search: true,
    searchType: 'input-range',
    minWidth: 64
  },

  {
    name: 'goodsStock',
    label: '单品库存',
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
    search: true,
    searchType: 'input-range',
    minWidth: 119
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    minWidth: 63
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    minWidth: 63
  },

  {
    name: 'categoryName',
    label: '商品分类',
    slot: true,
    minWidth: 95
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    minWidth: 101
  },
  {
    name: 'createTime',
    label: '关联时间',
    minWidth: 148
  },
  {
    name: 'mallGoodsStatus',
    label: '小程序商品状态',
    slot: true,
    minWidth: 123
  },
  {
    name: 'sort',
    label: '排序',
    slot: true,
    minWidth: 79
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 180
  }
]
