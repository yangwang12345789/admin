import { mallGoodsStatusOptions, spuUseTypeOptions, goodsTypeOptions } from '@/apis/gift/coupon'
import { goodsStatusOptions2 } from '@/apis/goods/goods'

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
    width: 120
  },
  {
    name: 'goodsName',
    label: '商品名称',
    width: 180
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
    width: 80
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
    name: 'mallGoodsPrice',
    label: '商城商品价格',
    width: 70
  },
  {
    name: 'oneSupPrice',
    label: '一件代发结算价',
    width: 70
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    width: 70
  },
  {
    name: 'taxValue',
    label: '税点',
    unit: '%',
    width: 50
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    width: 60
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
    name: 'grossMargin',
    label: '毛利率',
    hidden: true,
    search: true,
    searchType: 'input-range',
    isInt: false
  },
  {
    name: 'oneSupPrice',
    label: '一件代发结算价',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'categoryName',
    label: '商品分类',
    slot: true,
    width: 80
  },

  {
    name: 'mallGoodsStatus',
    label: '商城商品状态',
    slot: true,
    width: 105
  },
  {
    name: 'spuUseType',
    label: '商品用途',
    slot: true,
    width: 80
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    width: 113
  },
  {
    name: 'createTime',
    label: '关联时间',
    width: 150
  },
  {
    name: 'goodsCreateTime',
    label: '创建时间/首次审核通过时间',
    width: 150,
    slot: true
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
    width: 90
  }
]
