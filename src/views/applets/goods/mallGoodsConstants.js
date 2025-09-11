import { goodsTypeOptions, spuUseTypeOptions } from '@/apis/gift/coupon'
import { searchCountryByName2 } from '@/apis/applets/country'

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
    width: 200
  },

  {
    name: 'goodsType',
    label: '商品类型',
    hidden: true,
    search: true,
    options: goodsTypeOptions,
    searchType: 'select'
  },
  {
    name: 'zhCountryName',
    label: '国家',
    search: true,
    hidden: true,
    options: [],
    searchType: 'autocomplete',
    attrs: {
      suggestionsApi: searchCountryByName2,
      valueKey: 'countryId',
      nameKey: 'zhCountryName'
    }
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
    name: 'spuUseType',
    label: '商品用途',
    search: true,
    hidden: true,
    options: spuUseTypeOptions,
    searchType: 'select'
  },

  {
    name: 'oneCostPrice',
    label: '一件代发成本价'
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'mallGoodsPrice',
    label: '售价',
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    search: true,
    searchType: 'input-range',
    isInt: false
  },
  {
    name: 'oneCostPrice',
    label: '一件代发成本价',
    search: true,
    searchType: 'input-range'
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
    name: 'spuUseType',
    label: '商品用途',
    slot: true
  },
  {
    name: 'categoryName',
    label: '商品分类'
  },
  {
    name: 'zhCountryName',
    label: '国家'
  },
  {
    name: 'goodsCreateTime',
    label: '创建时间/首次审核通过时间',
    width: 160,
    slot: true
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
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
