<template>
  <PageWrapLayout>
    <div class="back-icon" @click="goBack">
      <el-icon><ArrowLeft /></el-icon>返回
    </div>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="codeId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['applets:codeList:editDate']"
          type="primary"
          icon="clock"
          size="small"
          :disabled="!multiple"
          @click="handleEditDate"
          >修改有效期
        </el-button>

        <el-button
          v-hasPermi="['applets:codeList:active']"
          type="success"
          icon="folder-checked"
          size="small"
          :disabled="!multiple"
          @click="handleActiveCard"
          >批量激活
        </el-button>

        <el-button
          v-hasPermi="['applets:codeList:disActive']"
          type="warning"
          icon="folder-delete"
          size="small"
          :disabled="!multiple"
          @click="handleDisActiveCard"
          >批量关闭
        </el-button>

        <el-button
          v-hasPermi="['applets:codeList:export']"
          type="primary"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>

      <template #activateStatus="scope">
        <EnumTag :mapping="activateStatusOptionsMapping" name="activateStatus" :scope="scope" />
      </template>
      <template #useStatus="scope">
        <EnumTag :mapping="useStatusOptionsMapping" name="useStatus" :scope="scope" />
      </template>
      <template #boxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.miniCodeUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.miniCode"
        />
      </template>
    </TableWithSearchForm>

    <template v-if="createCardFormDialogVisible">
      <createCardFormDialog
        v-model="createCardFormDialogVisible"
        :data="createCardFormDialogData"
        :type="cardType"
        :submitApi="codeUpdateLimitTime"
        title="修改有效期"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed } from 'vue'
import { columns } from './codeConstants'
import {
  listCode,
  codeBatchActive,
  codeDisBatchActive,
  codeUpdateLimitTime,
  activateStatusOptionsMapping,
  useStatusOptionsMapping
} from '@/apis/applets/code'
import { onCommonExport } from '@/utils'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'CodeTempList'
})
const router = useRouter()
const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParams = {
  pageNum: 1,
  pageSize: 10
}
const initParamsRef = ref(initParams)
let pagination = ref(initParams)
const searchFormRules = reactive({})
let selectTableRow = ref([])
const multiple = computed(() => !!selectTableRow.value.length)
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const onSizeChange = (val) => {
  pagination.value.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
  getList()
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const goBack = () => {
  router.go(-1)
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  const codeTempId = route.query.codeTempId
  if (codeTempId) queryParams.codeTempId = codeTempId

  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/miniGiftCodeManager/code/export',
    confirmTitle: '是否确认导出所有miniCode列表数据?',
    downloadTitle: 'miniCode列表'
  })
}
/** 激活礼券按钮操作 */
const handleActiveCard = () => {
  let ids = selectTableRow.value.map((item) => item.codeId)
  ElMessageBox.confirm('是否确认批量激活充值卡?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    codeBatchActive(ids).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = () => {
  let ids = selectTableRow.value.map((item) => item.codeId)
  ElMessageBox.confirm('', '是否确认批量关闭充值卡', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    codeDisBatchActive(ids).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('关闭成功')
      }
    })
  })
}
const cardType = ref()
const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()
const handleEditDate = () => {
  let ids = selectTableRow.value.map((item) => item.codeId)
  createCardFormDialogData.value = {
    codeIdList: ids
  }
  cardType.value = 'editDate'
  createCardFormDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination.value = initParamsRef.value
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  const codeTempId = route.query.codeTempId
  if (codeTempId) queryParams.codeTempId = codeTempId
  listCode(Object.assign({}, queryParams, pagination.value)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
      } else if (item.name === 'codeId' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.minCodeId = item?.value?.[0]
        searchParams.maxCodeId = item?.value?.[1]
        delete searchParams.codeId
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

onActivated(() => {
  getList()
})
</script>

<style scoped lang="scss">
.view-text {
  color: #409eff;
  cursor: pointer;
  display: block;
}
.off-text {
  color: #ff4949;
}
.el-dropdown-link {
  cursor: pointer;
  color: var(--el-color-primary);
  display: flex;
  align-items: center;
}
</style>
