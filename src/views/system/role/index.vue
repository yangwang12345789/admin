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
      ref="tableRef"
      rowKey="roleId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sys:role:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
        <!-- <el-button
          size="small"
          v-hasPermi="['sys:role:delete']"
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
            v-hasPermi="['sys:role:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sys:role:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <roleDetailDialog
        v-model="dialogVisible"
        :menuOptions="menuOptions"
        ref="roledetailRef"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, nextTick, onActivated } from 'vue'
import { columns } from './constants'
import { listRole, getRole, delRole } from '@/apis/system/role'
import { statusOptionsMapping } from '@/apis/system/user'
import { listMenu } from '@/apis/system/menu'
import roleDetailDialog from '@views/system/role/roleDetailDialog.vue'
import { getLeafIds } from '@utils'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
const route = useRoute()
defineOptions({
  name: 'Role'
})
const dialogVisible = ref(false)
const roledetailRef = ref()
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
let selectTableRow = ref([])
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const menuOptions = ref()
const leafsId = ref([])
const getMenuTreeselect = () => {
  return listMenu().then((response) => {
    menuOptions.value = response.data
    leafsId.value = getLeafIds(response.data)
  })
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
    getRole(row.roleId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
        dialogVisible.value = true

        const menuCheckedID = response.data.menuIdList
        nextTick(() => {
          const arr = []
          menuCheckedID.forEach((item) => {
            if (leafsId.value.includes(item)) {
              arr.push(item)
            }
          })
          roledetailRef.value?.setCheckedIds(arr)
        })
      }
    })
  }
}

const onDel = (row) => {
  const multiple = !!selectTableRow.value.length

  if (!multiple && !row.roleId) {
    ElMessage.info('请勾选角色')
    return
  }
  const roleIds = multiple ? selectTableRow.value.map((item) => item.roleId) : row.roleId

  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delRole(roleIds).then((response) => {
      if (response.resCode === '200') {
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
  listRole(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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

onMounted(() => {
  getMenuTreeselect()
})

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
