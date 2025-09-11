<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :hasExpand="true"
      :showRow="1"
      :showExpand="false"
      :pagination="pagination"
      searchPaddingLeft="24px"
      @onSelectAutoList="onSelectAutoList"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['distributor:distributor:add']"
          size="small"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          >新增</el-button
        >
      </template>

      <template #status="scope">
        <span @click="handleStatusChange(scope.row)">
          <el-switch :model-value="scope.row.status" :active-value="0" :inactive-value="1">
          </el-switch>
        </span>
        <span v-if="scope.row.status !== 0">关闭</span>
        <span v-else>开启</span>
      </template>

      <template #operation="scope">
        <div class="flex">
          <el-button
            v-hasPermi="['distributor:distributor:view']"
            size="small"
            type="primary"
            link
            icon="edit"
            @click="onEdit(scope.row, 'view')"
            >查看</el-button
          >
          <el-button
            v-hasPermi="['distributor:distributor:edit']"
            size="small"
            type="primary"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >编辑</el-button
          >
          <ViewLogButton
            :data="{
              ...scope.row,
              title: scope.row.distributorName
            }"
            :params="{
              distributorId: scope.row.distributorId
            }"
            :fetchApi="queryDistributorLogList"
          />
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <distributorDetailDialog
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
import {
  queryDistributorList,
  queryDistributorById,
  updateDistributorStatus,
  queryDistributorLogList
} from '@/apis/distributor/distributor'
import distributorDetailDialog from '@views/distributor/distributor/distributorDetailDialog.vue'
import { ElMessage } from 'element-plus'
defineOptions({
  name: 'DistributorManager'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const onSelectAutoList = (name, v, type) => {
  if (name === 'salesName') {
    if (type === 'select') {
      pagination.salesId = v
    } else {
      pagination.salesId = undefined
    }
  }
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    salesId: undefined
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  queryDistributorList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row, _type) => {
  if (row) {
    queryDistributorById(row.distributorId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = _type
        dialogVisible.value = true
      }
    })
  }
}

const handleStatusChange = (row) => {
  if (!row.distributorId) return

  let data = {
    distributorId: row.distributorId,
    status: row.status === 0 ? 1 : 0
  }

  updateDistributorStatus(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      getList()
    }
  })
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
