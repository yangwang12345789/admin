<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :hasExpand="true"
      :showRow="2"
      :showExpand="false"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['canteen:print:export']"
          type="success"
          icon="download"
          @click="handleExport"
          :loading="exportLoading"
          >导出</el-button
        >
      </template>
      <template #canteenType="scope">
        <EnumTag :mapping="canteenTypeOptionsMapping" name="canteenType" :scope="scope" />
      </template>
      <template #status="scope">
        <EnumTag :mapping="boxStatusOptionsMapping" name="status" :scope="scope" />
      </template>
      <template #qrCodeUrl="scope">
        <ImagePreviewDialog
          v-if="scope.row && scope.row.boxUrl"
          :isQr="true"
          :file="{
            fileUrl: scope.row.boxUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.boxId"
        />
        <span v-else>-</span>
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { onCommonExport, capitalizeFirstLetter } from '@/utils'
import { canteenTypeOptionsMapping } from '@/apis/canteen/client'
import { columns } from './constants'
import { printBoxRecordList } from '@/apis/canteen/printBoxRecord'

import { boxStatusOptionsMapping } from '@/apis/canteen/redeemCard'
defineOptions({
  name: 'PrintBoxRecord'
})

const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10
}
let pagination = reactive(initParmas)
const searchFormRules = reactive({})
const cancleRef = ref({})

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const tableRef = ref()
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/canteenBox/exportCanteenPrintBoxList',
    confirmTitle: '是否确认导出礼券打印记录?',
    downloadTitle: '礼券打印记录'
  })
}

const reset = (isNotNeedFetch) => {
  pagination = initParmas
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  printBoxRecordList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
        ['boxId', 'boxPrintPrice'].includes(item.name) &&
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
