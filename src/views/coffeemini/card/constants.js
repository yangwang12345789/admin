import { coffeeCardTypeOptions } from '@/apis/coffeemini/card'
export const columns = [
  {
    name: 'cardTempName',
    label: '卡券名称',
    search: true,
    searchType: 'input',
    minWidth: 324,
    align:'left'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    slot: true,
    showOverflowTooltip: true,
    minWidth: 110
  },
  {
    name: 'allCardNum',
    label: '卡券总数量',
    minWidth: 90
  },
  {
    name: 'usedCardNum',
    label: '已使用数量',
    minWidth: 90
  },
  {
    name: 'cardType',
    label: '卡券类型',
    slot: true,
    search: true,
    searchType: 'select',
    options: coffeeCardTypeOptions,
    minWidth: 105
  },
  {
    name: 'cardNo',
    label: '券号',
    search: true,
    searchType: 'input',
    hidden: true,
    type: 'number'
  },
  {
    name: 'cardCode',
    label: 'code码',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'storeNames',
    label: '适用门店',
    slot: true,
    minWidth: 105
  },
  {
    name: 'goodsNo',
    label: '商品编码',
    minWidth: 110,
    align:'left'
  },
  {
    name: 'goodsName',
    label: '商品名称',
    minWidth: 375,
    align:'left'
  },
  {
    name: 'remark',
    label: '备注',
    minWidth: 99,
    align:'left'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    minWidth: 146
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 100
  }
]
