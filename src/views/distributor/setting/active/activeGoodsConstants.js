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
    width: 120
  },
  {
    name: 'goodsName',
    label: '商品名称',
    width: 260
  },

  {
    name: 'homeShowStatus',
    label: '修改首页展示状态',
    slot: true
  },

  {
    name: 'spuUseType',
    label: '商品用途',
    slot: true
  },

  {
    name: 'goodsStock',
    label: '单品库存'
  },

  {
    name: 'goodsStatus',
    label: '商品状态',
    slot: true,
    width: 100
  },

  {
    name: 'goodsCreateTime',
    label: '创建时间/首次审核通过时间',
    width: 160,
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
    width: 100
  }
]
