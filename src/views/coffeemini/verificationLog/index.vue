<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :showExpand="false"
      :hasExpand="true"
      :showRow="2"
      :pagination="pagination"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['coffeemini:verificationLog:export']"
          type="warning"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #cardType="scope">
        <EnumTag :mapping="verificationCardTypeOptionsMapping" name="cardType" :scope="scope" />
      </template>
      <template #operateResultStatus="scope">
        <EnumTag :mapping="operateResultStatusMapping" name="operateResultStatus" :scope="scope" />
      </template>
      <template #scratchOffAwardLevel="scope">
        <EnumTag :mapping="awardLevelOptionsMapping" name="scratchOffAwardLevel" :scope="scope" />
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import {
  verificationCardTypeOptionsMapping,
  operateResultStatusMapping,
  queryCoffeeOfflineCardCheckLogList
} from '@/apis/coffeemini/verificationCard'
import { awardLevelOptionsMapping } from '@/apis/coffeemini/scratchCard'
import { onCommonExport } from '@/utils'
import { columns } from './constants'

defineOptions({
  name: 'VerificationLog'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/coffeeWriteOffCard/card/exportCoffeeOfflineCardCheckLogList',
    confirmTitle: '是否确认导出核销记录数据?',
    downloadTitle: '核销记录导出',
    isXlsx: true
  })
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  queryCoffeeOfflineCardCheckLogList(Object.assign({}, queryParams, pagination)).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
}

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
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
