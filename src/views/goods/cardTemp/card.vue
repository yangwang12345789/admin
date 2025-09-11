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
      label-width="80px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['operate:card:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd"
          >新增</el-button
        >

        <el-button
          v-hasPermi="['operate:card:import']"
          type="success"
          icon="upload"
          size="small"
          @click="handleImport"
          >导入</el-button
        >

        <el-button
          v-hasPermi="['operate:card:export']"
          type="warning"
          icon="download"
          size="small"
        @click="handleExport"
                  :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #cardStatus="scope">
        <EnumTag :mapping="cardStatusOptionsMapping" name="cardStatus" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            type="primary"
            v-hasPermi="['operate:card:edit']"
            link
            icon="edit"
            size="small"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            type="danger"
            v-hasPermi="['operate:card:delete']"
            link
            icon="delete"
            size="small"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <cardDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
    <template v-if="importFileVisible">
      <importFile
        ref="importFileRef"
        v-model="importFileVisible"
        @onSubmit="submitFileForm"
        title="电子券导入"
      >
        <template #download>
          <div class="link">
            <a onclick="window.event.cancelBubble=true" :href="downloadUrl">下载模板</a>
          </div>
        </template>
      </importFile>
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './cardConstants'
import {
  listCard,
  getCard,
  delCard,
  cardImport,
  cardStatusOptionsMapping
} from '@/apis/goods/cardTemp'
import { onCommonExport } from '@/utils'
import cardDetailDialog from '@views/goods/cardTemp/cardDetailDialog.vue'
import importFile from '@views/components/importFile.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
const props = defineProps(['cardTempId'])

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
const cancleRef = ref({})
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=电子券导入模板.xls'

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
  queryParams.cardTempId = props.cardTempId
  listCard(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
        searchParams[item.name] =
          Array.isArray(item?.value) && item.value[0] === null && item.value[1] === null
            ? undefined
            : item?.value
      }
    }
  }
  return searchParams
}
const onRefresh = () => {
  getList()
}

const exportLoading=ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.cardTempId = props.cardTempId
  exportLoading.value=true
  onCommonExport({
    onSuccess:()=>{
      exportLoading.value=false
    },
    queryParams,
    url: '/admin/goodsCard/exportCard',
    confirmTitle: '是否确认导出电子券数据?',
    downloadTitle: '电子券列表'
  })
}

const importFileVisible = ref(false)
const handleImport = () => {
  importFileVisible.value = true
}

const importFileRef = ref()
const submitFileForm = (data) => {
  const formData = new FormData()
  formData.append('file', data)
  formData.append('cardTempId', props.cardTempId)
  cardImport(formData).then((response) => {
    if (response.resCode === '200') {
      importFileRef.value.close()
      ElMessage.success('导入成功')
      onRefresh()
    }
  })
}

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {
    cardTempId: props.cardTempId
  }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getCard(row.cardId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = {
          ...response.data,
          cardTempId: +props.cardTempId
        }
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.cardNo + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delCard(row.cardId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
}

onBeforeMount(() => {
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
