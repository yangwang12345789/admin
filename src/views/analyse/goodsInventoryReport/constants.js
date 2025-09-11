export const columns = [
  {
    name: 'goodsNo',
    label: '商品编码',
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsStock',
    label: '当前库存'
  },
  {
    name: 'mallName',
    label: '商城名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'projectName',
    label: '项目名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'projectNo',
    label: '项目编码',
    search: true,
    searchType: 'input'
  },
  {
    name: 'totalBoxNum',
    label: '礼券总数'
  },
  {
    name: 'totalCanUsedBoxNum',
    label: '可使用数量'
  },
  {
    name: 'limitTime',
    label: '礼券初始有效日期'
  },
  {
    name: 'maxGoodsStock',
    label: '预警库存小于',
    hidden: true,
    search: true,
    searchType: 'input',
    type: 'number'
  },
  {
    name: 'createTime',
    label: '有效期',
    hidden: true,
    search: true,
    searchType: 'date-range-2',
    lgspan: 12
  },
  {
    name: 'canUsedBoxNum',
    label: '礼券可使用数',
    hidden: true,
    search: true,
    searchType: 'input-range'
  }
]
