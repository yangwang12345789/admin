<template>
  <PageWrapLayout>
    <TabTable
      ref="tableRef"
      label-width="130px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tabsOptions="goodsStatusOptions"
      :tabsData="tabsData"
      :tabActiveName="tabActiveName"
      :hasExpand="true"
      :selectTableRow="selectTableRow"
      rowKey="goodsId"
      @onSelectAutoList="onSelectAutoList"
      @selection-change="onSelectionChange"
      @onChange="onChange"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      class="goods"
    >
      <template #btn>
        <el-button
          v-hasPermi="['goods:goods:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleUpdate('add', undefined, '新增商品')"
          >新增
        </el-button>

        <el-button
          v-hasPermi="['goods:goods:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >

        <el-button
          v-hasPermi="['goods:goods:import']"
          type="success"
          icon="upload"
          size="small"
          @click="handleImport"
          >商品导入</el-button
        >

        <el-button
          v-hasPermi="['goods:goods:batchAddJiKeYun']"
          type="success"
          icon="plus"
          size="small"
          :disabled="selectTableRow.length === 0"
          :loading="batchJiKeYunLoading"
          @click="onBatchAddToJiKeYun"
          >批量加入吉客云匹配商品</el-button
        >

        <el-button
          size="small"
          v-hasPermi="['goods:goods:firstAudit']"
          type="primary"
          :disabled="!(hasSelectRow && selectGoodsStatus === 1)"
          @click="handleUpdate('firstAudit', undefined, '商品审核')"
          >商品审核</el-button
        >

        <el-button
          size="small"
          type="primary"
          v-hasPermi="['goods:goods:audit']"
          :disabled="!(hasSelectRow && selectGoodsStatus === 2)"
          @click="handleUpdate('audit', undefined, '商品复核')"
          >商品复核</el-button
        >
      </template>
      <template #goodsName="scope">
        <div class="name link" @click="handleUpdate('view', scope.row, '商品详情')">
          <!-- 后台商品 列表  驳回显示 判断  rejectShowStatus  0-不显示  1-显示 -->
          <span v-if="scope.row && scope.row.rejectShowStatus === 1" class="tag danger">驳</span>
          <Tooltip :content="scope.row.goodsName" :row="3"></Tooltip>
        </div>
      </template>
      <template #goodsNo="scope">
        <span :class="scope?.row?.mallGoodsCount > 0 ? 'success' : ''">
          {{ scope?.row?.goodsNo }}
        </span>
      </template>

      <template #goodsStatus="scope">
        <EnumTag :mapping="goodsStatusOptions2Mapping" name="goodsStatus" :scope="scope" />
        <div
          v-show="
            scope.row &&
            scope.row.applyRemark &&
            (scope.row.applyStatus === 0 || [5, 6].includes(scope.row.goodsStatus))
          "
          class="link"
          @click="onViewReason(scope.row)"
        >
          查看原因
        </div>
      </template>
      <template #spuUseType="scope">
        <EnumTag
          :mapping="spuUseTypeOptionsMapping"
          name="spuUseType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #oneSendType="scope">
        <EnumTag
          :mapping="oneSendTypeOptionsMapping"
          name="oneSendType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>

      <template #priceType="scope">
        <EnumTag
          :mapping="priceTypeOptionsMapping"
          name="priceType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #goodsCreateTime="scope">
        <template v-if="scope.row.createTime">
          <div v-show="scope.row.createTime">{{ scope.row.createTime }}</div>
          <div>{{ scope.row.auditSuccessTime || '-' }}</div>
        </template>
        <template v-else>-</template>
      </template>
      <template #isStockProduct="scope">
        <EnumTag
          :mapping="stockProductOptionsMapping"
          name="isStockProduct"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['goods:goods:view']"
                @click="handleUpdate('view', scope.row, '商品详情')"
              >
                <el-icon><View /></el-icon>查看
              </div>
              <div
                class="btn-link"
                v-hasPermi="['goods:goods:edit']"
                @click="handleUpdate('edit', scope.row, '编辑')"
                v-show="[0, 4].includes(scope.row.goodsStatus)"
              >
                <el-icon><Edit /></el-icon>编辑
              </div>

              <div
                class="btn-link"
                v-hasPermi="['goods:goods:copy']"
                @click="handleCopy(scope.row, scope.$index)"
              >
                <el-icon><CirclePlus /></el-icon>复制
              </div>
              <div
                class="btn-link"
                v-hasPermi="['goods:goods:editStock']"
                v-show="scope.row.goodsType !== 1"
                @click="handleUpdateStock(scope.row)"
              >
                <el-icon><EditPen /></el-icon>修改库存
              </div>
              <div
                class="btn-link"
                v-hasPermi="['goods:goods:editInfo']"
                @click="handleUpdate('changeInfo', scope.row, '商品信息编辑')"
                v-show="[1, 2].includes(scope.row.goodsStatus)"
              >
                <el-icon><EditPen /></el-icon>商品信息编辑
              </div>

              <div
                class="btn-link"
                v-hasPermi="['goods:goods:editPriceOnly']"
                v-show="[1, 2].includes(scope.row.goodsStatus)"
                @click="handleUpdate('changePrice', scope.row, '价格编辑')"
              >
                <el-icon><EditPen /></el-icon>价格编辑
              </div>

              <div
                class="btn-link"
                v-hasPermi="['goods:goods:editGoods']"
                @click="handleUpdate('changeGoods', scope.row, '商品变更申请')"
                v-show="[3].includes(scope.row.goodsStatus)"
              >
                <el-icon><EditPen /></el-icon>商品变更申请
              </div>
              <div
                class="btn-link"
                v-show="scope.row.goodsStatus === 3"
                v-hasPermi="['goods:goods:offShelf']"
                @click="handleOffShelf(scope.row)"
              >
                <el-icon><Bottom /></el-icon>下架
              </div>
              <div
                class="btn-link"
                v-hasPermi="['goods:goods:mall']"
                @click="handleMallGoods(scope.row)"
              >
                <el-icon><ShoppingCart /></el-icon>商城情况
              </div>
              <div
                class="btn-link"
                v-hasPermi="['goods:goods:package']"
                @click="handleGoodsPackage(scope.row)"
              >
                <el-icon><Connection /></el-icon>套餐情况
              </div>

              <ViewLogButton
                :data="{
                  ...scope.row,
                  title: scope.row.goodsName
                }"
                :params="{
                  goodsId: scope.row.goodsId
                }"
                :fetchApi="queryGoodsLog"
                :isLink="true"
              />
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TabTable>

    <template v-if="importFileVisible">
      <importFile
        ref="importFileRef"
        v-model="importFileVisible"
        @onSubmit="submitFileForm"
        title="商品导入"
      >
        <template #download>
          <div class="link">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
        </template>
      </importFile>
    </template>
    <table-column69-field
      ref="tableColumnComponentRef"
      goodsName="mallGoodsName"
      :showSameGoodsStatus="false"
    />
    <template v-if="stockFormDialogVisible">
      <stockFormDialog
        v-model="stockFormDialogVisible"
        :data="stockFormDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="detailDrawerVisible">
      <detailDrawer
        v-model="detailDrawerVisible"
        :data="detailDrawerData"
        :title="detailDrawerTitle"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="mallGoodsDrawerVisible">
      <mallGoodsDrawer v-model="mallGoodsDrawerVisible" :data="mallGoodsDrawerData" />
    </template>
    <template v-if="goodsPackageDrawerVisible">
      <goodsPackageDrawer v-model="goodsPackageDrawerVisible" :data="goodsPackageDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed } from 'vue'
import { columns } from './constants'
import {
  goodsStatusOptions,
  goodsStatusOptions2Mapping,
  priceTypeOptionsMapping,
  stockProductOptionsMapping,
  oneSendTypeOptionsMapping,
  listGoods,
  commitGoods,
  offShelf,
  getStock,
  groupImportGoods,
  offShelfApply
} from '@/apis/goods/goods'
import { queryGoodsLog } from '@/apis/common'
import TableColumn69Field from '@/components/tableColumn69Field/index.vue'
import detailDrawer from '@views/goods/goods/detailDrawer.vue'
import mallGoodsDrawer from '@views/goods/goods/mallGoodsDrawer.vue'
import goodsPackageDrawer from '@views/goods/goods/goodsPackageDrawer.vue'
const tableColumnComponentRef = ref()
import { batchAddJiKeYunMatchingGoods } from '@/apis/goods/jiKeYun'
import { spuUseTypeOptionsMapping, goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { getFirstList } from '@/apis/common'
import { onCommonExport, capitalizeFirstLetter } from '@/utils'
import { useRoute } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import importFile from '@views/components/importFile.vue'
import stockFormDialog from '@views/goods/goods/stockFormDialog.vue'
import { onBeforeMount } from 'vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
defineOptions({
  name: 'GoodsList'
})

const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=商品导入模板表.xls'

const tableRef = ref()
const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})
let tabsData = reactive({})
const tabActiveName = ref('allGoodsNum')
const searchFormRules = reactive({})

const cancleRef = ref({})
const onTabClick = (tab) => {
  tableRef.value?.clearSelection()
  selectTableRow.value = []
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  const _filter = goodsStatusOptions.find((item) => item.name === tab.paneName)

  pagination.pageNum = 1
  pagination.pageSize = 10
  pagination.goodsStatus = undefined
  pagination.queryStatus = undefined

  if (_filter && _filter.value !== '') {
    if (['stockWarnNum', 'applyNum', 'mallUsedNum'].includes(_filter.name)) {
      pagination.queryStatus = +_filter.value
      pagination.goodsStatus = undefined
    } else {
      pagination.goodsStatus = +_filter.value
      pagination.queryStatus = undefined
    }
  }

  getList()
}

let selectTableRow = ref([])
const selectGoodsStatus = computed(() => selectTableRow.value[0]?.goodsStatus)
const hasSelectRow = computed(() => selectTableRow.value.length === 1)

const onSelectionChange = (val) => {
  selectTableRow.value = val
}
// const tableRowClassName = ({ row, rowIndex }) => {
//   const selectIdArr = selectTableRow.value.map((item) => item.goodsId)
//   if (selectIdArr.indexOf(row.goodsId) > -1) {
//     return 'success-row'
//   }
//   return ''
// }
const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}

const onSelectAutoList = (name, v, type) => {
  if (name === 'brandName') {
    if (type === 'select') {
      pagination.brandId = v
    } else {
      pagination.brandId = undefined
    }
  }

  if (name === 'supName') {
    if (type === 'select') {
      pagination.supId = v
    } else {
      pagination.supId = undefined
    }
  }
}

/** 重新提交按钮操作 */
const handleResubmit = (row) => {
  ElMessageBox.confirm(`${row.goodsName}`, '是否确认重新提交?', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    commitGoods(row.goodsId).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('提交成功')
        onRefresh()
      }
    })
  })
}

/** 商品下架按钮操作 */
const handleOffShelf = (row) => {
  ElMessageBox.prompt(`${row.goodsName}`, '商品下架原因', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入商品下架原因',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      goodsId: row.goodsId,
      goodsNo: row.goodsNo,
      operateRemark: value
    }
    offShelf(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('下架成功')
        onRefresh()
      }
    })
  })
}
/** 商品申请下架审核按钮操作 */
const handleApplyOffShelf = (row) => {
  ElMessageBox.confirm('是否确认下架该商品？', '申请下架审核', {
    distinguishCancelAndClose: true,
    confirmButtonText: '通过',
    cancelButtonText: '驳回'
  })
    .then(() => {
      offShelfApply({
        goodsId: selectTableRow.value[0].goodsId,
        applyAuditType: 1
      }).then((response) => {
        if (response.resCode === '200') {
          ElMessage.success('下架成功')
          onRefresh()
        }
      })
    })
    .catch((action) => {
      if (action === 'cancel') {
        ElMessageBox.prompt('', '下架驳回', {
          confirmButtonText: '提交',
          cancelButtonText: '取消',
          inputPlaceholder: '请输入下架驳回理由',
          inputType: 'textarea'
        }).then(({ value }) => {
          offShelfApply({
            goodsId: selectTableRow.value[0].goodsId,
            applyAuditType: 2,
            operateRemark: value
          }).then((response) => {
            if (response.resCode === '200') {
              ElMessage.success('下架审核驳回')
              onRefresh()
            }
          })
        })
      }
    })
}
/** 复制按钮操作 */
const handleCopy = (row) => {
  const goodsNo = row.goodsNo
  ElMessageBox.confirm('确认复制商品编码为"' + goodsNo + '"的商品?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    detailDrawerData.value = {
      ...row,
      type: 'copy'
    }
    detailDrawerTitle.value = '新增商品'
    detailDrawerVisible.value = true
  })
}
/** 商城情况按钮操作 */
const mallGoodsDrawerVisible = ref(false)
const mallGoodsDrawerData = ref()
const handleMallGoods = (row) => {
  mallGoodsDrawerData.value = {
    ...row,
    goodsType: 1
  }
  mallGoodsDrawerVisible.value = true
}
/** 套餐情况按钮操作 */
const goodsPackageDrawerVisible = ref(false)
const goodsPackageDrawerData = ref()
const handleGoodsPackage = (row) => {
  goodsPackageDrawerData.value = row
  goodsPackageDrawerVisible.value = true
}

/** 修改库存按钮操作 */
const stockFormDialogVisible = ref(false)
const stockFormDialogData = ref()
const handleUpdateStock = (row) => {
  getStock(row.goodsId).then((response) => {
    if (response.resCode === '200') {
      stockFormDialogData.value = {
        goodsSkuList: response.data || [],
        goodsName: row.goodsName,
        goodsId: row.goodsId
      }
      stockFormDialogVisible.value = true
    }
  })
}

const detailDrawerVisible = ref(false)
const detailDrawerTitle = ref()
const detailDrawerData = ref()
const handleUpdate = (type, row, title) => {
  let selectRow = row ? row : selectTableRow.value[0]
  if (type === 'add') selectRow = {}
  detailDrawerData.value = {
    ...selectRow,
    type
  }
  detailDrawerTitle.value = title
  detailDrawerVisible.value = true
}

const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.queryStatus = pagination.queryStatus
  queryParams.goodsStatus = pagination.goodsStatus
  queryParams.brandId = pagination.brandId
  queryParams.supId = pagination.supId

  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/goods/exportGoodsSpuList',
    confirmTitle: '是否确认导出所有商品列表数据?',
    downloadTitle: '商品列表'
  })
}
const reset = (isNotNeedFetch) => {
  pagination = Object.assign({}, pagination, {
    pageNum: 1,
    pageSize: 10,
    brandId: undefined,
    supId: undefined,
    queryStatus: pagination.queryStatus,
    goodsStatus: pagination.goodsStatus
  })
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}

const batchJiKeYunLoading = ref(false)
const onBatchAddToJiKeYun = () => {
  batchJiKeYunLoading.value = true
  batchAddJiKeYunMatchingGoods({
    goodsIdList: selectTableRow.value.map((item) => item.goodsId)
  }).then((response) => {
    batchJiKeYunLoading.value = false
    if (response.resCode === '200') {
      ElMessage.success('批量加入吉客云匹配商品成功')
      onRefresh()
    }
  })
}

const importFileVisible = ref(false)
const handleImport = () => {
  importFileVisible.value = true
}
const importFileRef = ref()
const submitFileForm = (data, fileList) => {
  const formData = new FormData()
  formData.append('file', data)
  groupImportGoods(formData).then((response) => {
    importFileRef.value.setLoading(false)
    if (response.resCode === '200') {
      importFileRef.value.close()
      ElMessage.success('导入成功')
      onRefresh()
    }
  })
}

const onViewReason = (row) => {
  let val = row.applyRemark?.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, row.goodsStatus === 5 ? '驳回原因' : '下架原因', {
    confirmButtonText: '关闭',
    customClass: 'message-alert'
  })
}
const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true

  let queryParams = getFormParams()

  return listGoods(Object.assign({}, queryParams, pagination, { cancleRef })).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data.list || []
      total.value = response.data.totalCount || 0
      tabsData = response.data || {}
      console.log('getList加载完了')
    }
  })
}
const getFirstListData = () => {
  getFirstList({
    type: 1
  }).then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'cidOne')
    baseColumns[_index].options = response.data.categoryList.map((item) => ({
      label: item.cidName,
      value: item.cid
    }))
  })
}

const getSecondListData = (value) => {
  const _index = baseColumns.findIndex((item) => item.name === 'cidTwo')
  if (!value) {
    baseColumns[_index].options = []
    baseColumns[_index].value = undefined
    return
  }
  getFirstList({
    type: 2,
    parentId: value
  }).then((response) => {
    baseColumns[_index].options = [{ label: '全部', value: '' }].concat(
      response.data.categoryList.map((item) => ({
        label: item.cidName,
        value: item.cid
      }))
    )
  })
}

const onChange = (name, v) => {
  if (name === 'cidOne') {
    getSecondListData(v || '')
  }
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value[0]
        searchParams.endCreateTime = item?.value[1]
        delete searchParams.createTime
      } else if (item.name === 'auditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startAuditTime = item?.value[0]
        searchParams.endAuditTime = item?.value[1]
        delete searchParams.auditTime
      } else if (item.name === 'firstAuditPassTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startFirstAuditPassTime = item?.value[0]
        searchParams.endFirstAuditPassTime = item?.value[1]
        delete searchParams.firstAuditPassTime
      } else if (
        ['spuOneCostPrice', 'goodsSellPrice', 'goodsStock', 'grossMargin'].includes(item.name) &&
        (item?.value?.[0] >= 0 || item?.value?.[1] >= 0)
      ) {
        searchParams[`min${capitalizeFirstLetter(item.name)}`] = item?.value[0]
        searchParams[`max${capitalizeFirstLetter(item.name)}`] = item?.value[1]
        delete searchParams[item.name]
      } else {
        searchParams[item.name] =
          Array.isArray(item?.value) && item.value[0] === null && item.value[1] === null
            ? undefined
            : item?.value
      }
    }
  }
  return searchParams
}
onBeforeMount(() => {
  getFirstListData()
})

onActivated(() => {
  getList()
})
console.log('>>> baseColumns', baseColumns)
</script>

<style lang="scss" scoped>
.name.link {
  display: flex;
  align-content: center;
  justify-content: center;
  .tag {
    margin-top: 2px;
  }
}
</style>
