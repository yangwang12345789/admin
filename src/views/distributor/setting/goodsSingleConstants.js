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
    width: 200,
    showOverflowTooltip: true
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
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 100
  }
]
