export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 45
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
    width: 110,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    width: 150,
    showOverflowTooltip: true
  },
  {
    name: 'goodsSellPrice',
    label: '平台标准售价',
    width: 60
  },
  {
    name: 'spuOneSupPrice',
    label: '一件代发结算价',
    width: 60
  },
  {
    name: 'spuOneCostPrice',
    label: '一件代发成本价',
    width: 60
  },
  {
    name: 'spuTaxValue',
    label: '税点',
    unit: '%',
    width: 60
  },
  {
    name: 'grossMargin',
    label: '毛利率',
    width: 60
  },
  {
    name: 'goodsStock',
    label: '单品库存',
    width: 60
  },
  {
    name: 'goodsType',
    label: '商品类型',
    slot: true
  },
  {
    name: 'categoryName',
    label: '商品分类',
    slot: true
  },
  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName',
    width: 160,
    showOverflowTooltip: true
  }
]
