<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['email:send:batchImport']"
          type="success"
          icon="upload"
          size="small"
          @click="handleImport"
          >批量发送邮箱</el-button
        >
      </template>
      <template #emailSendStatus="scope">
        <EnumTag :mapping="emailSendStatusOptionsMapping" name="emailSendStatus" :scope="scope" />
      </template>

      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['email:send:preview']"
            link
            icon="edit"
            @click="handlePreview(scope.row)"
            >预览</el-button
          >
          <el-button
            v-hasPermi="['email:send:view']"
            size="small"
            link
            type="primary"
            icon="user"
            @click="onView(scope.row)"
            >查看</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>

    <template v-if="dialogVisible">
      <sendFormDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onPreview="onPreview"
        @onRefresh="getList"
      />
    </template>
    <el-dialog
      title="预览"
      v-model="previewOpen"
      width="800px"
      append-to-body
      :close-on-click-modal="false"
      class="preview-dialog"
    >
      <div v-html="previewInfo.emailSendContent"></div>
      <template #footer>
        <el-button @click="previewOpen = false">取 消</el-button>
      </template>
    </el-dialog>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listSend, getSend, emailSendStatusOptionsMapping } from '@/apis/email/send'
import { queryEmailTempInfo } from '@/apis/email/template'
import sendFormDialog from '@views/email/send/sendFormDialog.vue'

defineOptions({
  name: 'EmailSend'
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
const previewInfo = ref()
const previewOpen = ref()
const handlePreview = (row) => {
  previewInfo.value = {
    emailSendContent: row.emailSendContent
  }
  previewOpen.value = true
}
/** 预览按钮操作 */
const onPreview = (emailTempId) => {
  queryEmailTempInfo(emailTempId).then((response) => {
    handlePreview({
      emailSendContent: response.data.emailTempContent
    })
  })
}
const dialogVisible = ref(false)
let dialogData = ref()
const type = ref()
const onView = (row) => {
  if (row) {
    getSend(row.logId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'view'
        dialogVisible.value = true
      }
    })
  }
}
const handleImport = () => {
  type.value = 'import'
  dialogData.value = {}
  dialogVisible.value = true
}

const tableRef = ref()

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
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listSend(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
