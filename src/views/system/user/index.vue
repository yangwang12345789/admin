<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :hasExpand="true"
      :showRow="1"
      :showExpand="false"
      ref="tableRef"
      rowKey="userId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sys:user:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
        <!-- <el-button
          size="small"
          v-hasPermi="['sys:user:delete']"
          type="danger"
          @click="onDel"
          icon="Delete"
          >删除</el-button
        > -->
      </template>
      <template #status="scope">
        <EnumTag :mapping="statusOptionsMapping" name="status" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sys:user:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sys:user:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <userDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { listUser, getUser, delUser, statusOptionsMapping } from '@/apis/system/user'
import userDetailDialog from '@views/system/user/userDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'

defineOptions({
  name: 'User'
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
const cancleRef = ref({})
const tableRef = ref()
let selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const onAdd = () => {
  type.value = 'add'
  dialogData.value = {
    status: 0,
    dataPermission: 0,
    dataOperatePermission: 0
  }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getUser(row.userId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = {
          ...response.data,
          roleIds: Array.isArray(response.data.roleIds) ? response.data.roleIds : []
        }
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}
const onDel = (row) => {
  const multiple = !!selectTableRow.value.length

  if (!multiple && !row.userId) {
    ElMessage.info('请勾选用户')
    return
  }
  const userIds = multiple ? selectTableRow.value.map((item) => item.userId) : row.userId

  ElMessageBox.confirm('是否确认删除用户ID为"' + userIds + '"的数据项?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delUser(userIds).then((response) => {
      if (response.resCode === '200') {
        tableRef.value.clearSelection()
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  selectTableRow.value = []
  if (!isNotNeedFetch) onRefresh()
}

const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listUser(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
      searchParams[item.name] = item?.value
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
