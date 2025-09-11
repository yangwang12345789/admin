<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      ref="tableRef"
      :pagination="pagination"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #boxId="scope">
        <span
          v-if="scope.row && scope.row.boxIds"
          class="ellipsis"
          @click="handleBoxIds(scope.row.boxIds)"
        >
          {{ scope.row.boxIds }}
        </span>
        <span v-else>-</span>
      </template>
    </TableWithSearchForm>
    <el-dialog
      :align-center="true"
      class=""
      title="Params"
      v-model="dialogVisible"
      width="600px"
      append-to-body
      :close-on-click-modal="false"
    >
      <el-row>
        <el-col :span="24">
          <span style="font-size: 16px; line-height: 28px">{{ boxIdsInfo }}</span>
        </el-col>
      </el-row>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="dialogVisible = false">取 消</el-button>
        </div>
      </template>
    </el-dialog>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './limitLogConstants'
import { queryBoxLimitLogList } from '@/apis/gift/giftCard'

const props = defineProps(['boxTempId'])
const dialogVisible = ref(false)
const boxIdsInfo = ref()
const handleBoxIds = (data) => {
  boxIdsInfo.value = data
  dialogVisible.value = true
}
const tableRef = ref()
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

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.boxTempId = props.boxTempId
  queryBoxLimitLogList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
      } else {
        searchParams[item.name] = item?.type === 'number' ? +item?.value : item?.value || undefined
      }
    }
  }
  return searchParams
}

onBeforeMount(() => {
  getList()
})
</script>
