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
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sys:notice:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #noticeType="scope">
        <EnumTag
          :mapping="noticeTypeOptionsMapping"
          name="noticeType"
          :scope="scope"
          isSpan="true"
        />
      </template>
      <template #content="scope">
        <div v-html="scope.row.content"></div>
      </template>
      <template #noticeStatus="scope">
        <EnumTag :mapping="noticeStatusOptionsMapping" name="noticeStatus" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sys:notice:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sys:notice:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <noticeDetailDialog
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
import {
  listNotice,
  getNotice,
  delNotice,
  noticeTypeOptionsMapping,
  noticeStatusOptionsMapping
} from '@/apis/system/notice'
import noticeDetailDialog from '@views/system/notice/noticeDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'Notice'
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
const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row, acitonType) => {
  if (row) {
    getNotice(row.noticeId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = acitonType
        dialogVisible.value = true
      }
    })
  }
}
const tableRef = ref()
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delNotice(row.noticeId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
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
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listNotice(Object.assign({}, pagination, queryParams)).then((response) => {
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
