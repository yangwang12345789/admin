<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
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
          v-hasPermi="['coffeemini:auth:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >新增</el-button
        >
        <el-button
          v-hasPermi="['coffeemini:auth:export']"
          type="warning"
          icon="download"
          size="small"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #authFileDTO="scope">
        <div v-if="scope.row && scope.row.authFileDTO && scope.row.authFileDTO.fileName">
          <PdfPreviewDialog :file="scope.row.authFileDTO" />
        </div>
      </template>
      <template #promiseFileDTO="scope">
        <div v-if="scope.row && scope.row.promiseFileDTO && scope.row.promiseFileDTO.fileName">
          <PdfPreviewDialog :file="scope.row.promiseFileDTO" />
        </div>
      </template>
      <template #startAndEndTime="scope">
        <div v-if="scope.row.authStartTime">
          {{ dayjs(scope.row.authStartTime).format('YYYY-MM-DD') }}至{{
            dayjs(scope.row.authEndTime).format('YYYY-MM-DD')
          }}
        </div>
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['coffeemini:auth:view']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleUpdate(scope.row, 'view')"
            >查看</el-button
          >

          <el-button
            v-hasPermi="['coffeemini:auth:edit']"
            size="small"
            link
            type="primary"
            icon="edit"
            @click="handleUpdate(scope.row, 'edit')"
            >编辑</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <authDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { queryCoffeeAuthList, queryCoffeeAuthInfo } from '@/apis/coffeemini/auth'
import dayjs from 'dayjs'
import authDetailDialog from '@views/coffeemini/auth/authDetailDialog.vue'
import { onCommonExport } from '@/utils'
defineOptions({
  name: 'CoffeeminiAuth'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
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
  const queryParams = getFormParams()
  queryCoffeeAuthList(Object.assign({}, queryParams, pagination)).then((response) => {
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
    if (item.name === 'authStartTime' && (item?.value?.[0] || item?.value?.[1])) {
      searchParams.queryStartTime = item?.value?.[0]
      searchParams.queryEndTime = item?.value?.[1]
      delete searchParams.authStartTime
    } else {
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}

onActivated(() => {
  getList()
})
const exportLoading=ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  exportLoading.value=true
  onCommonExport({
    onSuccess:()=>{
      exportLoading.value=false
    },
    queryParams,
    url: '/admin/coffeeAuth/exportCoffeeAuthData',
    confirmTitle: '是否确认导出该页面数据?',
    downloadTitle: '上海牌授权管理'
  })
}
const handleAdd = () => {
  type.value = 'add'
  dialogData.value = {
    authFileDTO: [],
    promiseFileDTO: [],
    otherFileList: []
  }
  dialogVisible.value = true
}

const handleUpdate = (row, btnType) => {
  if (row) {
    queryCoffeeAuthInfo(row.authId).then((response) => {
      if (response.resCode === '200') {
        const data = response.data
        dialogData.value = {
          ...data,
          authFileDTO: data.authFileDTO ? [data.authFileDTO] : [],
          promiseFileDTO: data.promiseFileDTO ? [data.promiseFileDTO] : []
        }
        type.value = btnType
        dialogVisible.value = true
      }
    })
  }
}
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
