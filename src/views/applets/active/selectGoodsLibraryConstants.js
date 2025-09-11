import { mallGoodsStatusOptions, spuUseTypeOptions } from '@/apis/gift/coupon'
import { searchCountryByName2 } from '@/apis/applets/country'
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
    width: 90,
    search: true,
    searchType: 'input'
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
    name: 'mallGoodsName',
    label: '商品名称',
    width: 160
  },
  {
    name: 'miniOneCid',
    label: '一级分类',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
  },
  {
    name: 'miniTwoCid',
    label: '二级分类',
    search: true,
    hidden: true,
    options: [],
    searchType: 'select'
  },
  {
    name: 'labelId',
    label: '筛选标签',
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
    name: 'mallGoodsPrice',
    label: '售价',
    width: 60,
    search: true,
    searchType: 'input-range'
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
    label: '单品库存',
    width: 60,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'labelNames',
    label: '标签'
  },
  {
    name: 'zhCountryName',
    label: '国家'
  },
  {
    name: 'categoryName',
    label: '商品分类'
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true
  },
  {
    name: 'createTime',
    label: '关联时间'
  },
  {
    name: 'mallGoodsStatus',
    label: '小程序商品状态',
    slot: true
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
