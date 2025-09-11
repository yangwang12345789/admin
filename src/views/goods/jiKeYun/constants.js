import {
  matchStatusOptions,
  skuBarcodeDelFlagOptions,
  goodsStatusOptions2
} from '@/apis/goods/goods'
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
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'skuBarcode',
    label: '商品条码',
    hidden: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsStatus',
    label: '商品状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: goodsStatusOptions2
  },
  {
    name: 'matchStatus',
    label: '匹配状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: matchStatusOptions
  },
  {
    name: 'skuBarcodeDelFlag',
    label: '商品规格状态',
    hidden: true,
    search: true,
    searchType: 'select',
    options: skuBarcodeDelFlagOptions
  },
  {
    name: 'system',
    label: '系统商品信息',
    slot: true
  },
  {
    name: 'jiKeYun',
    label: '吉客云商品信息',
    slot: true
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
