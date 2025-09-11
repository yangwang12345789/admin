<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { queryCustomBoxGoodsStockWarningReport } from '@/apis/analyse/index'
import { onCommonExport } from '@/utils'

defineOptions({
  name: 'GoodsInventoryReport'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const reset = (isNotNeedFetch) => {
  pagination = initParams
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}

const tableRef = ref()
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startLimitTime = item?.value?.[0]
        searchParams.endLimitTime = item?.value?.[1]
        delete searchParams.createTime
      } else if (item.name === 'canUsedBoxNum' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.minCanUsedBoxNum = item?.value?.[0]
        searchParams.maxCanUsedBoxNum = item?.value?.[1]
        delete searchParams.canUsedBoxNum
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

const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryCustomBoxGoodsStockWarningReport(Object.assign({}, pagination, queryParams)).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
}

onActivated(() => {
  getList()
})
</script>
