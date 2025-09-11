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
    width: 150
  },
  {
    name: 'goodsName',
    label: '商品名称'
  },

  {
    name: 'mallGoodsPrice',
    label: '商品售价',
    width: 150
  },
  {
    name: 'mallGoodsStatus',
    label: '商城商品状态',
    slot: true,
    width: 150
  },
  {
    name: 'createTime',
    label: '关联时间',
    width: 150
  },
  {
    name: 'mallName',
    label: '商城名称'
  },
  {
    name: 'updateTime',
    label: '更新时间',
    width: 150
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 150
  }
]
