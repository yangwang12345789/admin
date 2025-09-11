import { goodsTypeOptions } from '@/apis/gift/coupon'
import { accountTypeOptions } from '@/apis/order/order'
export const columns = [
  {
    name: 'orderNo',
    label: '发货单号',
    slot: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsNo',
    label: '发货商品编码',
    search: true,
    searchType: 'input'
  },
  {
    name: 'goodsName',
    label: '发货商品名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'convertNo',
    label: '兑换单号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'exchangeGoodsName',
    label: '兑换商品名称',
    search: true,
    searchType: 'input'
  },
  {
    name: 'exchangeGoodsNo',
    label: '兑换商品编码',
    search: true,
    searchType: 'input',
    hidden: true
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
    name: 'boxId',
    label: '礼券编号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'supName',
    label: '供应商',
    hasPermi: 'project:detail:supName',
    search: true,
    searchType: 'input'
  },
  {
    name: 'sortStatus',
    label: '时间排序',
    hidden: true,
    search: true,
    searchType: 'select',
    options: [
      {
        value: '',
        label: '全部'
      },
      { label: '正序', value: 0 },
      { label: '倒序', value: 1 }
    ]
  },

  {
    name: 'goodsNum',
    label: '发货数量'
  },
  {
    name: 'orderStatuses',
    label: '订单状态',
    slot: true
  },
  {
    name: 'accountType',
    label: '账号类型',
    slot: true
  },

  {
    name: 'orderTime',
    label: '下单时间',
    search: true,
    searchType: 'date-time-range-2',
    slot: true,
    lgspan: 12
  },
  {
    name: 'accountType',
    label: '账号类型',
    hidden: true,
    search: true,
    searchType: 'select',
    options: accountTypeOptions
  }
]
