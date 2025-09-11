export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'mallName',
    label: '商城名称'
  },
  {
    name: 'mallType',
    label: '商城类型',
    slot: true
  },
  {
    name: 'projectNoStr',
    label: '项目编号',
    slot: true,
    width: 170,
    showOverflowTooltip: true
  },
  {
    name: 'mallGoodsPrice',
    label: '商城商品售价'
  },
  {
    name: 'mallGoodsStatus',
    label: '商城商品状态',
    slot: true
  },
  {
    name: 'createTime',
    label: '关联时间'
  },
  {
    name: 'updateTime',
    label: '更新时间'
  }
]
