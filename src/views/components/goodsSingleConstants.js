import { sameGoodsStatusOptions, spuUseTypeOptions, goodsTypeOptions } from '@/apis/gift/coupon'
import { queryBrandByName } from '@/apis/common'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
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
    width: 310,
    showOverflowTooltip: true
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
    name: 'goodsType',
    label: '商品类型',
    search: true,
    hidden: true,
    options: goodsTypeOptions,
    searchType: 'select'
  },
  {
    name: 'goodsSellPrice',
    label: '平台标准售价',
    isActive: false,
    width: 80
  },
  {
    name: 'mallGoodsPrice',
    label: '商城商品售价',
    isActive: true,
    width: 80
  },
  {
    name: 'oneSupPrice',
    label: '一件代发结算价',
    width: 80
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    width: 80
  },
  {
    name: 'taxValue',
    label: '税点',
    unit: '%',
    width: 50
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
    name: 'goodsType',
    label: '商品类型',
    slot: true
  },
  {
    name: 'categoryName',
    label: '商品分类',
    width: 150,
    slot: true
  },
  {
    name: 'spuUseType',
    label: '商品用途',
    slot: true
  },
  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName',
    width: 250,
    showOverflowTooltip: true
  },
  // {
  //   name: 'goodsCreateTime',
  //   label: '创建时间/首次审核通过时间',
  //   slot: true,
  //   width: 160
  // },
  {
    name: 'createTime',
    label: '创建时间',
    width: 146
  },
  {
    name: 'auditSuccessTime',
    label: '首次审核通过时间',
    width: 146
  },
  {
    name: 'goodsSellPrice',
    label: '售价',
    hidden: true,
    search: true,
    searchType: 'input-range',
    isActive: false
  },
  {
    name: 'mallGoodsPrice',
    label: '商城售价',
    hidden: true,
    search: true,
    searchType: 'input-range',
    isActive: true
  },
  {
    name: 'grossMargin',
    label: '一件代发毛利率',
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
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
