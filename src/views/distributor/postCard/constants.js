export const columns = [
  {
    label: '海报编码',
    name: 'posterNo',
    width: 100
  },
  {
    name: 'distributorName',
    label: '分销商名称',
    search: true,
    searchType: 'input',
    width: 150
  },
  {
    name: 'channelName',
    label: '渠道客户名称',
    search: true,
    searchType: 'input',
    width: 150
  },
  {
    name: 'goodsName',
    label: '商品名称',
    search: true,
    searchType: 'input',
    width: 200
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    width: 120,
    search: true,
    searchType: 'input'
  },
  {
    name: 'qrCodeUrl',
    label: '商品链接',
    slot: true,
    width: 400
  },
  {
    name: 'mallGoodsPrice',
    label: '售价'
  },
  {
    name: 'posterUrl',
    label: '海报图片',
    slot: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    width: 146
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 200
  }
]
