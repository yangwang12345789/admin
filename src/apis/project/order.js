import request from '@/utils/request'
import axios from 'axios'
import pick from 'lodash/pick'
let CancelToken = axios.CancelToken
// 查询项目订单列表
export function listOrder(obj) {
  const { cancleRef, ...data } = obj
  return request({
    cancelToken: new CancelToken(function executor(c) {
      if (cancleRef) {
        cancleRef.value = {
          cancel: c
        }
      }
    }),
    url: '/admin/project/queryProjectList',
    method: 'post',
    data: data
  })
}
export function queryProjectCount() {
  return request({
    url: `/admin/project/queryProjectCount`,
    method: 'get'
  })
}

// 项目详情接口
export function getOrder(projectId) {
  return request({
    url: `/admin/project/queryProjectInfo`,
    method: 'post',
    data: { projectId: Number(projectId) }
  })
}

// 项目订单-项目打印详情--未完成
export function getPrintInfo(projectId) {
  return request({
    url: '/admin/project/print/info?projectId=' + projectId,
    method: 'get'
  })
}

// 项目新增草稿
export function saveProjectDraft(data) {
  return request({
    url: '/admin/project/saveProjectDraft',
    method: 'post',
    data: data
  })
}

// 项目编辑草稿
export function updateProjectDraft(data) {
  return request({
    url: '/admin/project/updateProjectDraft',
    method: 'post',
    data: data
  })
}

// 项目采购保存草稿
export function updateCgProjectDraft(data) {
  return request({
    url: '/admin/project/cgProjectDraft',
    method: 'post',
    data: data
  })
}

// 高级修改项目-项目提交
export function highUpdateProject(data) {
  return request({
    url: '/admin/project/seniorEditorProject ',
    method: 'post',
    data: data
  })
}

// 项目新增提交
export function saveSubmit(data) {
  return request({
    url: '/admin/project/saveProject',
    method: 'post',
    data: data
  })
}

// 项目编辑提交
export function updateSubmit(data) {
  return request({
    url: '/admin/project/updateProject',
    method: 'post',
    data: data
  })
}

// 查询项目退单详细
export function getChargebackInfo(projectId) {
  return request({
    url: `/admin/project/child/chargeBack/info?projectId=${projectId}`,
    method: 'get'
  })
}

// 查询项目补单详细
export function getSupplementInfo(projectId) {
  return request({
    url: `/admin/project/child/supplement/info?projectId=${projectId}`,
    method: 'get'
  })
}

// 查询项目成本价补单详细
export function getPriceSupplementInfo(projectId) {
  return request({
    url: `/admin/project/child/costPriceSupplement/info?projectId=${projectId}`,
    method: 'get'
  })
}

// 项目采购保存草稿
export function saveDraft(data) {
  return request({
    url: '/admin/project/cgProjectDraft',
    method: 'post',
    data: data
  })
}

// 项目采购审核通过项目
export function opeAuditPass(data) {
  return request({
    url: '/admin/project/cgAuditProjectSuccess',
    method: 'post',
    data: data
  })
}

// 项目采购审核驳回
export function opeAuditRefuse(data) {
  return request({
    url: '/admin/project/cgAuditProjectFail',
    method: 'post',
    data: data
  })
}

//项目采购总监审核通过
export function dgmAuditPass(data) {
  return request({
    url: '/admin/project/cgLeaderAuditSuccess',
    method: 'post',
    data: data
  })
}

// 项目采购总监审核驳回
export function dgmAuditRefuse(data) {
  return request({
    url: '/admin/project/cgLeaderAuditFail',
    method: 'post',
    data: data
  })
}

//项目销售审核通过
export function salesAuditPass(data) {
  return request({
    url: '/admin/project/salesAuditSuccess',
    method: 'post',
    data: data
  })
}

// 项目销售审核驳回
export function salesAuditRefuse(data) {
  return request({
    url: 'admin/project/salesAuditFail',
    method: 'post',
    data: data
  })
}

// 项目销售总监审核通过
export function salesDirAuditPass(data) {
  return request({
    url: '/admin/project/salesLeaderAuditSuccess',
    method: 'post',
    data: data
  })
}

// 项目销售总监审核驳回
export function salesDirAuditRefuse(data) {
  return request({
    url: '/admin/project/salesLeaderAuditFail',
    method: 'post',
    data: data
  })
}

// 项目财务审核通过
export function finAuditPass(data) {
  return request({
    url: '/admin/project/cwAuditSuccess',
    method: 'post',
    data: data
  })
}

// 项目财务审核驳回
export function finAuditRefuse(data) {
  return request({
    url: '/admin/project/cwAuditFail',
    method: 'post',
    data: data
  })
}

// 项目成本价列表
export function getOtherCostList(projectId) {
  return request({
    url: '/admin/project/queryProjectOtherCost',
    method: 'post',
    data: { projectId }
  })
}

// 保存项目其他成本价
export function updateProjectOtherCost(data) {
  return request({
    url: '/admin/project/updateProjectOtherCost',
    method: 'post',
    data: data
  })
}

// 确认交付
export function confirmDelivery(data) {
  return request({
    url: '/admin/project/saveProjectFinish',
    method: 'post',
    data: data
  })
}

// 查询项目交付信息
export function queryProjectFinish(data) {
  return request({
    url: '/admin/project/queryProjectFinish',
    method: 'post',
    data: data
  })
}

// 项目状态变更
export function updateProjectStatus(data) {
  return request({
    url: '/admin/project/updateProjectStatus',
    method: 'post',
    data: data
  })
}

// 查询项目礼券数据
export function queryProjectBoxData(data) {
  return request({
    url: `/admin/project/queryProjectBoxData`,
    method: 'post',
    data: data
  })
}

// 项目礼券生成页面信息
export function queryReadyCreateBox(data) {
  return request({
    url: `/admin/project/queryReadyCreateBox`,
    method: 'post',
    data: data
  })
}

// 项目管理-生成礼券-生成礼券
export function boxDataGenerateBoxInfo(data) {
  return request({
    url: `/admin/project/boxDataGenerateBoxInfo`,
    method: 'post',
    data: data
  })
}

// 项目管理-生成卡券-卡券数据查询
export function queryProjectMiniCardData(data) {
  return request({
    url: `/admin/project/queryProjectMiniCardData`,
    method: 'post',
    data: data
  })
}

// 项目管理-生成卡券-卡券生成页面信息
export function queryReadyCreateProjectMiniCard(data) {
  return request({
    url: `/admin/project/queryReadyCreateProjectMiniCard`,
    method: 'post',
    data: data
  })
}

// 项目管理-生成卡券-生成卡券
export function coffeeCardGenerateCardInfo(data) {
  return request({
    url: `/admin/project/coffeeCardGenerateCardInfo`,
    method: 'post',
    data: data
  })
}

// 项目订单撤销
export function projectRevoke(data) {
  return request({
    url: '/admin/project/revoke',
    method: 'post',
    data: data
  })
}

// 项目商品-销售导入
export function needGoodsSalesImport(data) {
  return request({
    url: '/admin/project/scheme/salesImport',
    method: 'post',
    data: data
  })
}

// 项目商品-采购导入
export function needGoodsOperateImport(data) {
  return request({
    url: '/admin/project/needGoods/operateImport',
    method: 'post',
    data: data
  })
}

// 根据商品编码查询商品信息
export function toGoodsNo(data) {
  return request({
    url: '/goodsManager/query/goodsNo',
    method: 'post',
    data: data
  })
}

// 查询项目商品详情
export function getGoodsInfo(itemGoodsId) {
  return request({
    url: '/project/goods/info?itemGoodsId=' + itemGoodsId,
    method: 'get'
  })
}

// 新增项目商品
export function saveGoods(data) {
  return request({
    url: '/project/save/goods',
    method: 'post',
    data: data
  })
}

// 修改项目商品
export function updateGoods(data) {
  return request({
    url: '/project/update/goods',
    method: 'post',
    data: data
  })
}

// 删除项目商品
export function delGoods(itemGoodsId) {
  const data = {
    itemGoodsId
  }
  return request({
    url: '/project/delete/goods',
    method: 'post',
    data: data
  })
}

// 采购审核-导入项目商品
export function importPlanGoods(data) {
  return request({
    url: '/project/planGoods/import',
    method: 'post',
    data: data
  })
}

// 采购审核-查询项目子商品
export function planChildGoodsList(goodsId) {
  return request({
    url: '/project/planGoods/queryChildGoodsList?goodsId=' + goodsId,
    method: 'get'
  })
}

// 项目订单收款记录
export function getProjectReceiptInfo(projectId) {
  return request({
    url: '/project/queryProjectReceiptInfo?projectId=' + projectId,
    method: 'get'
  })
}

// 收款提交接口
export function saveProjectReceipt(data) {
  return request({
    url: '/project/receipt/save',
    method: 'post',
    data: data
  })
}
// 项目收款管理-列表查询
export function getProjectReceiptList(data) {
  return request({
    url: '/project/receipt/queryList',
    method: 'post',
    data: data
  })
}

// 撤销审核-审核驳回
export function revokeAuditRefuse(data) {
  return request({
    url: '/project/revoke/auditRefuse',
    method: 'post',
    data: data
  })
}

// 撤销审核-审核通过
export function revokeAuditPass(projectId) {
  return request({
    url: '/project/revoke/auditPass',
    method: 'post',
    data: { projectId }
  })
}

// 项目订单-补充附件接口
export function supplementData(data) {
  return request({
    url: '/project/supplement/data',
    method: 'post',
    data: data
  })
}

// 项目订单-集采商品改价
export function updateLatestInPrice(data) {
  return request({
    url: '/project/update/latestInPrice',
    method: 'post',
    data: data
  })
}

// 项目订单初始化
export function statusInitProject(data) {
  return request({
    url: '/project/status/init',
    method: 'post',
    data: data
  })
}

// 删除项目
export function delProject(projectId) {
  return request({
    url: '/admin/project/deleteProject',
    method: 'post',
    data: { projectId }
  })
}

// 查询项目统计数据
export function getProjectStatisticalData(projectId) {
  return request({
    url: '/project/data/queryProjectStatisticalData',
    method: 'post',
    data: { projectId }
  })
}

// 项目管理-获取收货地址信息
export function getAddressInfo(projectId) {
  return request({
    url: '/admin/project/queryAddressInfo?projectId=' + projectId,
    method: 'get'
  })
}

// 项目管理-修改收货地址信息
export function updateReceiptAddressInfo(data) {
  return request({
    url: '/admin/project/updateReceiptAddressInfo',
    method: 'post',
    data: data
  })
}

// 项目商品变更
// 项目管理-查看-项目商品变更详情
export function projectNeedGoodsChangeInfo(data) {
  return request({
    url: '/project/queryProjectNeedGoodsChangeInfo',
    method: 'post',
    data: data
  })
}
// 项目管理-集采项目 项目商品变更前校验
export function projectNeedGoodsChangeBeforeCheck(data) {
  return request({
    url: '/project/projectNeedGoodsChangeBeforeCheck',
    method: 'post',
    data: data
  })
}
// 项目管理-查看-项目商品变更申请
export function saveProjectNeedChangeRecord(data) {
  return request({
    url: '/project/saveProjectNeedChangeRecord',
    method: 'post',
    data: data
  })
}

// 模糊搜索上海牌商城商品
export function searchMallGoodsListByGoodsName(data) {
  return request({
    url: '/admin/coffeeMall/mallGoods/queryCoffeeMallGoodsByName',
    method: 'post',
    data
  })
}

// 项目管理-生成卡券
// 卡券列表
export function getProjectMiniCardList(projectId) {
  return request({
    url: '/project/miniCard/queryProjectMiniCardList',
    method: 'post',
    data: { projectId }
  })
}
// 生成卡券详情查询
export function getProjectMiniCardGenerateInfo(projectCardId) {
  return request({
    url: '/project/miniCard/queryProjectMiniCardGenerateInfo?projectCardId=' + projectCardId,
    method: 'get'
  })
}
// 生成接口
export function saveGenerateCoffeeMiniCard(data) {
  return request({
    url: '/project/miniCard/generateCoffeeMiniCard',
    method: 'post',
    data: data
  })
}

// 0 待提交  1 采购审核  2  采购总监审核 3 销售审核  4 销售总监审核 5 财务审核  6 交付中 7 已交付
export const projectsStatusOptions = [
  { label: '全部', value: '', name: 'allProjectNum' },
  { label: '待提交', value: 0, name: 'waitSubmitNum', color: '#ffba00', type: 'info' },
  {
    label: '待采购主管审核',
    value: 1,
    name: 'waitOperationAuditNum',
    color: '#409eff',
    type: 'danger'
  },
  { label: '待采购总监审核', value: 2, name: 'waitDgmAuditNum', color: '#409eff', type: 'danger' },
  { label: '待销售审核', value: 3, name: 'waitSalesAuditNum', color: '#409eff', type: 'danger' },
  {
    label: '待销售总监审核',
    value: 4,
    name: 'waitSalesDirectorAuditNum',
    color: '#409eff',
    type: 'danger'
  },
  { label: '待财务主管审核', value: 5, name: 'waitFinAuditNum', color: '#409eff', type: 'danger' },
  { label: '交付中', value: 6, name: 'deliveringNum', color: '#409eff', type: 'warning' },
  { label: '已交付', value: 7, name: 'alreadyDeliveryNum', color: '#67c23a', type: 'success' }
]

export const projectsStatusOptionsMapping = new Map(
  projectsStatusOptions.filter((item) => item.value !== '').map((item) => [+item.value, item])
)

export const businessTypeOptions = [
  { label: '全部', value: '' },
  { label: '礼券购买', value: 0, type: 'success' },
  { label: '礼券兑换(后结算)', value: 1, type: 'success' },
  { label: '线下集采', value: 2, type: 'warning' },
  { label: '线下代发', value: 7, type: 'warning' },
  { label: '食堂换购', value: 3 },
  { label: '上海咖啡卡券', value: 4, type: 'danger' },
  { label: '世界甲礼充值券', value: 5, type: 'danger' },
  { label: '其他', value: 6, type: 'info' }
]

export const businessTypeOptionsMapping = new Map(
  businessTypeOptions.map((item) => [+item.value, { ...item, value: +item.value }])
)

export const projectSceneOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 1,
    label: '元旦'
  },
  {
    value: 2,
    label: '春节'
  },
  {
    value: 3,
    label: '元宵节'
  },
  {
    value: 4,
    label: '妇女节'
  },
  {
    value: 5,
    label: '劳动节'
  },
  {
    value: 6,
    label: '儿童节'
  },
  {
    value: 7,
    label: '端午节'
  },
  {
    value: 8,
    label: '中秋节'
  },
  {
    value: 9,
    label: '国庆节'
  },
  {
    value: 10,
    label: '重阳节'
  },
  {
    value: 11,
    label: '防暑降温'
  },
  {
    value: 12,
    label: '防寒保暖'
  },
  {
    value: 13,
    label: '员工补餐'
  },
  {
    value: 14,
    label: '女性关爱'
  },
  {
    value: 15,
    label: '老年慰问'
  },
  {
    value: 16,
    label: '生日'
  },
  {
    value: 0,
    label: '其他'
  }
]
export const projectSceneOptionsMapping = new Map(
  projectSceneOptions.map((item) => [+item.value, item])
)

export const paymentStatusOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '未收款',
    type: 'danger'
  },
  {
    value: 1,
    label: '部分收款',
    type: 'warning'
  },
  {
    value: 2,
    label: '全部收款',
    type: 'success'
  }
]
export const paymentStatusOptionsMapping = new Map(
  paymentStatusOptions.map((item) => [+item.value, item])
)

export const projectTypeOptions = [
  {
    value: '',
    label: '全部'
  },
  {
    value: 0,
    label: '正常',
    type: 'primary'
  },
  {
    value: 1,
    label: '退单',
    type: 'warning',
    tag: '退'
  },
  {
    value: 2,
    label: '销售补单',
    type: 'success',
    tag: '销补'
  },
  {
    value: 3,
    label: '成本价补单',
    type: 'success',
    tag: '成补'
  }
]
export const projectTypeOptionsMapping = new Map(
  projectTypeOptions.map((item) => [+item.value, item])
)
export const projectGiftCardBoxTypeOptions = [
  {
    value: 1,
    label: '大通卡'
  },
  {
    value: 2,
    label: '小通卡'
  },
  {
    value: 3,
    label: '定制型(多选一)'
  },
  {
    value: 4,
    label: '定制型(固定金额)'
  },
  {
    value: 5,
    label: '蛋糕专用'
  }
]
export const projectGiftCardBoxTypeOptionsMapping = new Map(
  projectGiftCardBoxTypeOptions.map((item) => [+item.value, item])
)
export const receiptStatusOptions = [
  { label: '全部', value: '', name: 'allNum' },
  { label: '部分收款', value: 1, name: 'partReceiptNum' },
  { label: '已收款', value: 2, name: 'alreadyReceiptNum' }
]

export const receiptAuditStatusOptions = [
  { label: '未收款', value: 0, type: 'danger' },
  { label: '部分收款', value: 1, type: 'warning' },
  { label: '全部收款', value: 2, type: 'success' }
]

export const receiptAuditStatusOptionsMapping = new Map(
  receiptAuditStatusOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const projectSettlementTypeOptions = [
  { label: '全部', value: '' },
  { label: '项目预付', value: 0, type: 'warning' },
  { label: '项目后付', value: 1, type: 'success' }
]

export const projectSettlementTypeOptionsMapping = new Map(
  projectSettlementTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)

export const settlementTypeOptions = [
  { label: '全部', value: '' },
  { label: '直接结算', value: 0, type: 'warning' },
  { label: '平台结算', value: 1, type: 'success' }
]

export const settlementTypeOptionsMapping = new Map(
  settlementTypeOptions.filter((item) => item.value !== '').map((item) => [item.value, item])
)
// 0 代发 1集采
export const sendTypeOptions = [
  {
    label: '代发',
    value: 0,
    init: 'initOneSupPrice',
    cost: 'spuOneCostPrice',
    spu: 'spuOneSupPrice'
  },
  {
    label: '集采',
    value: 1,
    init: 'initMtSupPrice',
    cost: 'spuMtCostPrice',
    spu: 'spuMtSupPrice'
  }
]
export const sendTypeOptionsMapping = new Map(sendTypeOptions.map((item) => [item.value, item]))

const goodsKey = [
  'projectId',
  'projectGoodsId',
  'projectSchemeId',
  'goodsId',
  'goodsNo',
  'goodsName',
  'goodsNum',
  'sendType',
  'oneSendType',
  'initMtSupPrice',
  'initOneSupPrice',
  'spuMtSupPrice',
  'spuMtCostPrice',
  'spuOneSupPrice',
  'spuOneCostPrice',
  'spuTaxValue',
  'deliveryContent',
  'supId',
  'supName',
  'cgName',
  'remark',
  'goodsSerialNumber'
]

export const flattenSchemeData = (schemeDTOList, sendType, otherGoodsStrArray = []) => {
  return schemeDTOList.flatMap((scheme) => {
    const { goodsDTOList = [], ...otherScheme } = scheme
    if (goodsDTOList && goodsDTOList.length === 0) {
      return [
        {
          ...otherScheme,
          sendType
        }
      ]
    }

    // 否则，扁平化 goodsDTOList
    return goodsDTOList.map((goods) => ({
      ...otherScheme, // 保留方案的其他字段
      ...pick(goods, [...goodsKey, ...otherGoodsStrArray])
    }))
  })
}

export const schemeKey = [
  'schemeName',
  'boxNo',
  'projectSchemeId',
  'schemeSalesPrice',
  'schemeCostPrice',
  'schemeDetail',
  'schemeNum',
  'schemeRemark'
]

export const schemeColumnKey = [
  'schemeName',
  'projectSchemeId',
  'boxNo',
  'schemeSalesPrice',
  'schemeCostPrice',
  'schemeDetail',
  'index',
  'schemeNum',
  'schemeRemark'
]





export const unflattenData = (flattenedData, otherGoodsStrArray = []) => {

  if(flattenedData === null) return []
  return flattenedData.reduce((result, item) => {
    // 查找当前方案是否已经存在
    let scheme = result.find((s) => s.projectSchemeId === item.projectSchemeId)

    // 如果该方案不存在，则创建该方案对象
    if (!scheme || !item.goodsId) {
      scheme = {
        ...pick(item, schemeKey),
        goodsDTOList: []
      }
      result.push(scheme)
    }

    // 将商品信息添加到该方案的 goodsDTOList 中

    if (scheme.projectSchemeId && !!item.goodsId)
      scheme.goodsDTOList.push(pick(item, [...goodsKey, ...otherGoodsStrArray]))

    return result
  }, [])
}

// 去掉前端创建的方案id
export const unflattenDataNew = (flattenedData) => {
  if(flattenedData === null) return []
 return flattenedData.map(item=>{
    return {...item,projectSchemeId:item.projectSchemeId.toString().indexOf('id')>-1?undefined:item.projectSchemeId,goodsDTOList:item.goodsDTOList.map(key=>{
      return {...key,projectSchemeId:key.projectSchemeId.toString().indexOf('id')>-1?undefined:key.projectSchemeId}
    })}
  })
}