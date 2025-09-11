<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="2"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #params="scope">
        <div class="link" @click="onParams(scope.row.params)">
          {{ scope.row.params }}
        </div>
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
          <p style="font-size: 16px; line-height: 28px">{{ paramsInfo }}</p>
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
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listLog } from '@/apis/system/log'
defineOptions({
  name: 'Log'
})
const dialogVisible = ref(false)
const paramsInfo = ref()
const onParams = (data) => {
  paramsInfo.value = data
  dialogVisible.value = true
}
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
const cancleRef = ref({})

const onSizeChange = (val) => {
  pagination.value.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination.value = initParamsRef.value
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listLog(Object.assign({}, queryParams, pagination.value), cancleRef).then((response) => {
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
      if (item.name === 'createDate' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createDate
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
