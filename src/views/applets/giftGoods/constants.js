import { spuUseTypeOptions, mallGoodsStatusOptions } from '@/apis/gift/coupon'
import { appletGoodsStatusOptions } from '@/apis/applets/goods'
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
    name: 'goodsNo',
    label: '商品编码'
  },
  {
    name: 'mallGoodsName',
    label: '商品名称',
    width: 200,
    search: true,
    searchType: 'input',
    showOverflowTooltip: true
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
    options: appletGoodsStatusOptions,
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
    name: 'giftSceneId',
    label: '场景',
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
    searchType: 'input-range'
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
    searchType: 'input-range'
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
    name: 'labelNames',
    label: '标签'
  },
  {
    name: 'giftSceneNames',
    label: '场景'
  },
  {
    name: 'zhCountryName',
    label: '国家'
  },
  {
    name: 'categoryName',
    label: '商品分类',
    width: 150
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true
  },
  {
    name: 'createTime',
    label: '关联时间',
    width: 160
  },
  {
    name: 'mallGoodsStatus',
    label: '小程序商品状态',
    slot: true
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
    width: 120
  }
]
