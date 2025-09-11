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
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['basic:audit:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #businessType="scope">
        <EnumTag
          :mapping="businessTypeOptionsMapping"
          name="businessType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['basic:audit:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >修改</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <auditDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        :treeData="treeData"
        :deptMapping="deptMapping"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import {
  queryList,
  getAduditDetail,
  businessTypeOptionsMapping,
  getDeptUsers
} from '@/apis/basic/audit'
import auditDetailDialog from '@views/basic/audit/auditDetailDialog.vue'

defineOptions({
  name: 'Audit'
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

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row, acitonType) => {
  if (row) {
    getAduditDetail(row.nodeId).then((response) => {
      if (response.resCode === '200') {
        const data = response.data
        dialogData.value = {
          ...data,
          dealWithUserIds: data.dealWithUserIds
            ? data.dealWithUserIds.split(',').map((item) => +item)
            : []
        }
        type.value = acitonType
        dialogVisible.value = true
      }
    })
  }
}
const tableRef = ref()

const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryList(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}
const treeData = ref([])
const deptMapping = ref(new Map())
const getUserList = () => {
  getDeptUsers().then((response) => {
    if (response.resCode === '200') {
      const deptList = response.data.deptUserTree
      // 避免部门id和人员userId重复
      const baseNum = 1000
      treeData.value = deptList.map((deptItem) => {
        if (deptItem.userList.length > 0) {
          deptItem.children = deptItem.userList.map((item) => ({
            ...item,
            value: item.userId,
            label: item.showName
          }))
        }
        return {
          ...deptItem,
          value: deptItem.deptId + baseNum,
          label: deptItem.name
        }
      })

      deptMapping.value = new Map(deptList.map((item) => [item.deptId + baseNum, item]))
    }
  })
}
onMounted(async () => {
  getUserList()
  getList()
})
</script>
