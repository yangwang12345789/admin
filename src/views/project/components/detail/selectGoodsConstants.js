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
    label: '商品编码',
    width: 100
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    span: 8
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input',
    hidden: true,
    span: 8
  },
  {
    name: 'oneSendType',
    label: '能否代发',
    slot: true,
    width: 72
  },
  {
    name: 'spuMtSupPrice',
    label: '集采结算价(转换前)',
    width: 50
  },
  {
    name: 'spuMtCostPrice',
    label: '集采成本价(转换后)',
    width: 70
  },
  {
    name: 'spuOneSupPrice',
    label: '一件代发结算价(转换前)',
    width: 70
  },
  {
    name: 'spuOneCostPrice',
    label: '一件代发成本价(转换后)',
    width: 70
  },
  {
    name: 'cgName',
    label: '采购员',
    width: 80
  },
  {
    name: 'spuTaxValue',
    label: '税点',
    width: 80,
    unit: '%'
  },
  {
    name: 'categoryName',
    label: '商品分类',
    width: 150,
    slot: true,
    showOverflowTooltip: true
  }
]
