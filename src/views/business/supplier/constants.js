import { isCooperationOptions } from '@/apis/supplier/supplier'
export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    width: 46
  },
  {
    name: 'supName',
    label: '供应商名称',
    search: true,
    searchType: 'input',
    width: 220,
    hasPermi: 'project:detail:supName',
    align:'left'
  },
  {
    name: 'username',
    label: '账号',
    width: 180,
    search: true,
    searchType: 'input',
    align:'left'
  },
  {
    name: 'accountType',
    label: '账号类型',
    width: 100,
    hidden: true,
    slot: true,
    search: true,
    searchType: 'select',
    options: [
      {
        value: '',
        label: '全部'
      },
      {
        value: 0,
        label: '商家自营'
      },
      {
        value: 1,
        label: '平台代理'
      }
    ]
  },
  {
    name: 'isSupportOne',
    label: '能否代发',
    hidden: true,
    search: true,
    searchType: 'select',
    options: [
      {
        value: '',
        label: '全部'
      },
      {
        value: 0,
        label: '能'
      },
      {
        value: 1,
        label: '不能'
      }
    ]
  },
  {
    name: 'auditStatus',
    label: '审核状态',
    slot: true,
    width: 130
  },
  {
    name: 'paymentType',
    label: '结算类型',
    slot: true,
    width: 90,
    search: true,
    searchType: 'select',
    options: [
      {
        value: '',
        label: '全部'
      },
      {
        value: 0,
        label: '周结'
      },
      {
        value: 1,
        label: '月结'
      },
      {
        value: 2,
        label: '现结'
      },
      {
        value: 3,
        label: '预付'
      }
    ]
  },
  {
    name: 'isSupportOne',
    label: '能否代发',
    slot: true,
    width: 100
  },

  {
    name: 'isCooperation',
    label: '是否有合作',
    hidden: true,
    search: true,
    searchType: 'select',
    options: isCooperationOptions
  },
  {
    name: 'cgName',
    label: '管理人',
    hidden: true,
    slot: true,
    search: true,
    searchType: 'input'
  },
  {
    name: 'supContactName',
    label: '联系人',
    search: true,
    searchType: 'input',
    width: 110
  },
  {
    name: 'supContactMobile',
    label: '手机号',
    search: true,
    searchType: 'input',
    width: 120
  },
  {
    name: 'paymentDay',
    label: '账期天数'
  },
  {
    name: 'supLevel',
    label: '供应商等级',
    slot: true,
    width: 90
  },
  {
    name: 'accountType',
    label: '账号类型',
    slot: true,
    width: 100
  },
  {
    name: 'isCooperation',
    label: '是否有合作',
    slot: true,
    width: 100
  },
  {
    name: 'cgName',
    label: '管理人'
  },
  {
    name: 'status',
    label: '账号状态',
    slot: true
  },
  {
    name: 'createTime',
    label: '注册时间',
    width: 150
  },
  {
    name: 'createTime',
    label: '注册时间',
    hidden: true,
    sloter: true,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12
  },
  {
    name: 'remark',
    label: '备注',
    search: true,
    searchType: 'input',
    hidden: true
  },
  {
    name: 'auditStatusStr',
    label: '审核状态',
    hidden: true,
    search: true,
    slotable: true,
    searchType: 'checkbox',
    span: 16,
    lgspan: 12,
    options: [
      {
        value: 0,
        label: '待审核'
      },
      {
        value: 1,
        label: '待采购总监审核'
      },
      {
        value: 2,
        label: '审核通过'
      },
      {
        value: 3,
        label: '审核驳回'
      }
    ]
  },
  {
    name: 'remark',
    label: '备注',
    width: 200,
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    width: 120
  }
]
