import { businessTypeOptions, projectSceneOptions, projectTypeOptions } from '@/apis/project/order'
import { querySalesManByName, queryCustomerByName } from '@/apis/project/customer'

export const columns = [
  {
    type: 'selection',
    fixed: 'left',
    align: 'center',
    reserveSelection: true,
    minWidth: 46
  },

  {
    name: 'serialNumber',
    label: '项目序列号',
    minWidth: 154,
    slot: true,
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'projectName',
    label: '项目名称',
    minWidth: 241,
    slot: true,
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'projectNo',
    label: '项目编号',
    minWidth: 116,
    sortable: 'custom',
    search: true,
    searchType: 'input',
    showOverflowTooltip: true,
    align:'left'
  },
  {
    name: 'businessType',
    label: '业务类型',
    minWidth: 120,
    slot: true,
    search: true,
    searchType: 'select',
    options: businessTypeOptions
  },
  {
    name: 'projectStatus',
    label: '项目状态',
    minWidth: 116,
    slot: true
  },
  {
    name: 'cusName',
    label: '客户名称',
    minWidth: 140,
    search: true,
    searchType: 'autocomplete',
    searchKey: 'customerId',
    attrs: {
      suggestionsApi: queryCustomerByName,
      searchKey: 'cusName',
      valueKey: 'customerId',
      nameKey: 'cusName',
      arrayKey: 'customer',
      arrayKey: 'list'
    },
    showOverflowTooltip: true
  },

  {
    name: 'projectSalesMoney',
    label: '项目销售金额',
    minWidth: 102
  },
  {
    name: 'projectTotalCostMoney',
    label: '项目成本价',
    minWidth: 90
  },
  {
    name: 'salesName',
    label: '业务员',
    search: true,
    searchType: 'autocomplete',
    searchKey: 'userId',
    minWidth: 80,
    attrs: {
      suggestionsApi: querySalesManByName,
      searchKey: 'name',
      valueKey: 'userId',
      nameKey: 'showname'
    }
  },

  {
    name: 'projectType',
    label: '项目类型',
    hidden: true,
    search: true,
    searchType: 'select',
    options: projectTypeOptions
  },
  {
    name: 'projectScene',
    label: '项目场景',
    hidden: true,
    search: true,
    searchType: 'select',
    options: projectSceneOptions
  },

  {
    name: 'cwAuditTime',
    label: '财务审核通过时间',
    minWidth: 146,
    search: true,
    searchType: 'date-time-range-2',
    lgspan: 12,
    labelminWidth: '150px'
  },
  {
    name: 'createTime',
    label: '创建时间',
    search: true,
    minWidth: 146,
    searchType: 'date-time-range-2',
    lgspan: 12,
    labelminWidth: '150px'
  },
  {
    name: 'operation',
    slot: true,
    fixed: 'right',
    label: '操作',
    minWidth: 110
  }
]
