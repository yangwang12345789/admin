<template>
  <PageWrapLayout class="page-hide-expand-btn">
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      :hasExpand="true"
      :showRow="2"
      ref="tableRef"
      rowKey="boxId"
      @onSelectAutoList="onSelectAutoList"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['gift:boundCard:editDate']"
          type="primary"
          icon="clock"
          :disabled="!multiple"
          @click="handleEditDate"
          >修改礼券
        </el-button>
        <el-button
          size="small"
          v-hasPermi="['gift:boundCard:import']"
          type="warning"
          icon="folder-checked"
          @click="onImport"
          >批量绑定
        </el-button>
        <el-button
          size="small"
          v-hasPermi="['gift:boundCard:export']"
          type="success"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          >导出</el-button
        >
      </template>

      <template #boxId="scope">
        <span :style="{ color: scope.row.projectNo ? '' : '#ff4949' }">{{ scope.row.boxId }}</span>
      </template>
      <template #boxFrom="scope">
        <EnumTag :mapping="boxFromOptionsMapping" name="boxFrom" :scope="scope" :isSpan="true" />
      </template>
      <template #projectNo="scope">
        <span v-if="scope.row.projectNo" class="link" @click="handleProject(scope.row.projectId)">{{
          scope.row.projectNo
        }}</span>
        <span v-else>无</span>
      </template>
      <template #boxType="scope">
        <EnumTag :mapping="boxTypeOptionsMapping" name="boxType" :scope="scope" />
      </template>
      <template #usedStatus="scope">
        <EnumTag :mapping="usedStatusOptionsMapping" name="usedStatus" :scope="scope" />
      </template>
      <template #boxStatus="scope">
        <EnumTag :mapping="boxStatusOptionsMapping" name="boxStatus" :scope="scope" />
      </template>
      <template #previewBoxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.previewBoxUrl,
            fileName: '查看预览二维码'
          }"
          :subtitle="scope.row.boxId"
        />
      </template>
      <template #boxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.boxUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.boxId"
        />
      </template>
      <template #operation="scope">
        <el-button
          v-hasPermi="['gift:boundCard:viewLog']"
          size="small"
          link
          type="primary"
          icon="view"
          @click="handleViewRecord(scope.row)"
          >查看合并记录</el-button
        >
      </template>
    </TableWithSearchForm>
    <template v-if="createGiftCardDialogVisible">
      <createGiftCardDialog
        title="修改礼券"
        v-model="createGiftCardDialogVisible"
        :data="createGiftCardDialogData"
        :hasRemark="true"
        type="editDate"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="printDialogVisible">
      <printDialog v-model="printDialogVisible" :data="printDialogData" :hasPrint="false" />
    </template>
    <template v-if="boundCarLogDialogVisible">
      <boundCarLogDialog v-model="boundCarLogDialogVisible" :data="boundCarLogDialogData" />
    </template>
    <template v-if="importFileVisible">
      <importFile
        ref="importFileRef"
        v-model="importFileVisible"
        @onSubmit="submitFileForm"
        title="批量绑定"
      >
        <template #download>
          <div class="link">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
        </template>
      </importFile>
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed } from 'vue'
import createGiftCardDialog from '@views/gift/components/createGiftCardDialog.vue'
import boundCarLogDialog from '@views/gift/boundCard/boundCarLogDialog.vue'
import importFile from '@views/components/importFile.vue'
import printDialog from '@views/components/printDialog.vue'
import { columns } from './constants'
import { onCommonExport, capitalizeFirstLetter } from '@/utils'
import dayjs from 'dayjs'
import {
  boxFromOptionsMapping,
  usedStatusOptionsMapping,
  boxStatusOptionsMapping,
  boxTypeOptionsMapping
} from '@/apis/gift/giftCard'
import { listBoundCardData, boundCardImport, boundCardMergeLog } from '@/apis/gift/boundCard'
import { getPrintInfo } from '@/apis/project/order'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'

const route = useRoute()
defineOptions({
  name: 'BoundCard'
})

const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})
const searchFormRules = reactive({})
const cancleRef = ref({})
const selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const multiple = computed(() => !!selectTableRow.value.length)
const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const onSelectAutoList = (name, v, type) => {
  if (name === 'boxShowName') {
    if (type === 'select') {
      pagination.boxTempId = v
    } else {
      pagination.boxTempId = undefined
    }
  }
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    boxTempId: undefined
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}
const printDialogVisible = ref(false)
const printDialogData = ref(false)
const handleProject = (projectId) => {
  if (projectId === null) {
    ElMessage.warning('暂无项目信息')
    return
  }
  getPrintInfo(projectId === null ? 0 : projectId).then((response) => {
    if (response.resCode === '200') {
      printDialogVisible.value = true
      printDialogData.value = response.data || {}
      if (response.data.expectDueTime) {
        printDialogData.value.expectDueTime =
          typeof response.data?.expectDueTime === 'string'
            ? response.data?.expectDueTime.substring(0, 10)
            : null
      }
    }
  })
}
const createGiftCardDialogVisible = ref(false)
const createGiftCardDialogData = ref()
const handleEditDate = () => {
  createGiftCardDialogData.value = {
    boxIdList: selectTableRow.value.map((item) => item.boxId)
  }
  createGiftCardDialogVisible.value = true
}
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=批量绑定礼券模板表.xls'

const importFileVisible = ref(false)
const onImport = () => {
  importFileVisible.value = true
}
const boundCarLogDialogVisible = ref(false)
const boundCarLogDialogData = ref(false)
const handleViewRecord = (row) => {
  boundCardMergeLog(row.boxId).then((response) => {
    if (response.resCode == '200') {
      boundCarLogDialogData.value = {
        subtitle: row.boxId,
        boxMergeLogList: response.data.boxMergeLogList || []
      }
      boundCarLogDialogVisible.value = true
    }
  })
}
const importFileRef = ref()
const submitFileForm = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  boundCardImport(formData).then((response) => {
    importFileRef.value.setLoading(false)
    if (response.resCode === '200') {
      importFileRef.value.close()
      ElMessage.success('绑定成功')
      onRefresh()
    }
  })
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.boxTempId = pagination.boxTempId

  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    isXlsx: true,
    queryParams,
    url: '/admin/boxBinding/exportBoxBindingData',
    confirmTitle: '是否确认导出礼券绑定列表数据?',
    downloadTitle: '礼券绑定'
  })
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.boxTempId = route.query.boxTempId
  listBoundCardData(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
      } else if (
        ['boxUsablePrice'].includes(item.name) &&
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

onActivated(() => {
  getList()
})
</script>
