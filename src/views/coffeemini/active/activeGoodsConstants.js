import {
  mallGoodsStatusOptions,
  spuUseTypeOptions,
  miniActiveGoodsOptions
} from '@/apis/gift/coupon'
import { goodsStatusOptions2 } from '@/apis/goods/goods'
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
    label: '商品名称',
    width: 260
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    width: 60
  },
  {
    name: 'homeShowStatus',
    label: '修改首页展示状态',
    slot: true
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
    name: 'goodsStatus',
    label: '商品状态',
    search: true,
    hidden: true,
    options: goodsStatusOptions2,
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
    label: '一件代发成本价'
  },

  {
    name: 'grossMargin',
    label: '毛利率'
  },
  {
    name: 'goodsStock',
    label: '单品库存'
  },
  {
    name: 'categoryName',
    label: '商品分类',
    slot: true,
    width: 120
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    width: 100
  },

  {
    name: 'mallGoodsStatus',
    label: '小程序商品状态',
    slot: true
  },

  {
    name: 'mallGoodsPrice',
    label: '售价',
    search: true,
    hidden: true,
    searchType: 'input-range'
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    search: true,
    hidden: true,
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
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'goodsCreateTime',
    label: '创建时间/首次审核通过时间',
    width: 160,
    slot: true
  },
  {
    name: 'createTime',
    label: '关联时间',
    width: 160
  },
  {
    name: 'sort',
    label: '排序',
    slot: true
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 100
  }
]
