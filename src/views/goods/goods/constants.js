import { goodsTypeOptions, spuUseTypeOptions } from '@/apis/gift/coupon'
import { oneSendTypeOptions, stockProductOptions } from '@/apis/goods/goods'
import { queryBrandByName, searchSupplier } from '@/apis/common'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    reserveSelection: true,
    width: 45
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    width: 120,
    slot: true,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    slot: true,
    search: true,
    searchType: 'input',
    width: 310,
    align:'left'
  },
  {
    name: 'goodsSellPrice',
    label: '售价',
    width: 60
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    hidden: true,
    searchType: 'input'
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
    name: 'supName',
    label: '供应商',
    hidden: true,
    search: true,
    hasPermi: 'project:detail:supName',
    searchType: 'autocomplete',
    searchKey: 'supId',
    attrs: {
      suggestionsApi: searchSupplier,
      searchKey: 'supName',
      arrayKey: 'supplierList',
      valueKey: 'supId',
      nameKey: 'supName'
    }
  },

  {
    name: 'brandName',
    label: '商品品牌',
    hidden: true,
    search: true,
    searchType: 'autocomplete',
    searchKey: 'brandId',
    attrs: {
      suggestionsApi: queryBrandByName,
      searchKey: 'brandName',
      arrayKey: 'brandList',
      valueKey: 'brandId',
      nameKey: 'brandName'
    }
  },
  {
    name: 'brandId',
    label: '商品品牌',
    search: true,
    hidden: true
  },
  {
    name: 'goodsType',
    label: '商品类型',
    search: true,
    hidden: true,
    options: goodsTypeOptions.filter((item) => item.value !== 2),
    searchType: 'select'
  },
  {
    name: 'oneSendType',
    label: '是否支持代发',
    search: true,
    hidden: true,
    options: oneSendTypeOptions,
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
    name: 'goodsStock',
    label: '单品库存',
    search: false,
    hidden: true,
    searchType: 'input-range'
  },
  {
    name: 'spuMtSupPrice',
    label: '集采结算价(转换前)',
    width: 90
  },
  {
    name: 'spuMtCostPrice',
    label: '集采成本价(转换后)',
    width: 90
  },
  {
    name: 'spuOneSupPrice',
    label: '代发结算价(转换前)',
    width: 90
  },
  {
    name: 'spuOneCostPrice',
    label: '代发成本价(转换后)',
    width: 90
  },
  {
    name: 'spuTaxValue',
    label: '税点',
    unit: '%',
    width: 50
  },
  {
    name: 'grossMargin',
    label: '代发毛利率',
    width: 70,
    search: true,
    searchType: 'input-range',
    isInt: false
  },
  {
    name: 'spuOneCostPrice',
    label: '代发成本价',
    hidden: true,
    search: true,
    searchType: 'input-range'
  },
  {
    name: 'goodsBarcode',
    label: '商品条码',
    search: true,
    searchType: 'input',
    hidden: true,
    showOverflowTooltip: true
  },
  {
    name: 'cgName',
    label: '采购员',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    width: 100,
    align: 'center'
  },
  {
    name: 'goodsType',
    label: '商品类型',
    slot: true,
    width: 80
  },
  {
    name: 'categoryName',
    label: '分类',
    slot: true,
    width: 140
  },
  {
    name: 'spuUseType',
    label: '用途',
    slot: true,
    width: 80
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    width: 60
  },
  {
    name: 'oneSendType',
    label: '能否代发',
    slot: true,
    width: 72
  },
  {
    name: 'goodsBarcode',
    label: '商品条码',
    width: 120,
    showOverflowTooltip: true
  },
  {
    name: 'supName',
    label: '供应商',
    width: 250,
    showOverflowTooltip: true,
    hasPermi: 'project:detail:supName',
    align:'left'
  },
  {
    name: 'cgName',
    label: '采购员',
    width: 60
  },
  {
    name: 'auditTime',
    label: '首次审核通过时间',
    hidden: true,
    search: true,
    lgspan: 12,
    searchType: 'date-time-range-2'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    lgspan: 12,
    hidden: true,
    searchType: 'date-time-range-2'
  },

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
    name: 'isStockProduct',
    label: '库存属性',
    search: true,
    hidden: true,
    options: stockProductOptions,
    searchType: 'select'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 100,
    align: 'center'
  }
]
