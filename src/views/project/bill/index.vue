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
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button v-hasPermi="['project:bill:apply']" type="primary" icon="plus" @click="onAdd"
          >申请开票</el-button
        >
      </template>
      <template #billStatus="scope">
        <el-tag v-if="scope.row.billStatus == 0" type="danger">未申请</el-tag>
        <el-tag v-if="scope.row.billStatus == 1" type="warning">申请中</el-tag>
        <el-tag v-if="scope.row.billStatus == 2" type="success">已开票</el-tag>
      </template>

      <template #billType="scope">
        <span v-if="scope.row.billType == 0">普通发票</span>
        <span v-if="scope.row.billType == 1">增值税专用发票</span>
      </template>

      <template #headerType="scope">
        <el-tag v-if="scope.row.headerType == 1" type="warning">企业</el-tag>
        <el-tag v-if="scope.row.headerType == 0" type="success">个人</el-tag>
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="btn-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div v-hasPermi="['project:bill:invoice']" v-if="scope.row.billStatus == 1">
                <el-dropdown-item>
                  <el-button plain type="primary" icon="edit" @click="onEdit(scope.row, 'open')"
                    >开票</el-button
                  >
                </el-dropdown-item>
              </div>
              <div v-hasPermi="['project:bill:revoke']" v-if="scope.row.billStatus == 1">
                <el-dropdown-item>
                  <el-button plain type="primary" icon="delete" @click="onDel(scope.row)"
                    >撤销开票</el-button
                  >
                </el-dropdown-item>
              </div>
              <div v-hasPermi="['project:bill:viewBill']">
                <el-dropdown-item>
                  <el-button plain type="primary" icon="view" @click="onEdit(scope.row, 'view')"
                    >查看发票</el-button
                  >
                </el-dropdown-item>
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <billDetailDialog
        v-model="dialogVisible"
        ref="roledetailRef"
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
import { listBill, applyBill, getBillInfo, deleteBill, makeOutBill } from '@/apis/project/bill'
import billDetailDialog from '@views/project/bill/billDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
const route = useRoute()
defineOptions({
  name: 'ProjectBill'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const onEdit = (row, name) => {
  if (row) {
    getBillInfo(row.billId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = name
        dialogVisible.value = true
      }
    })
  }
}
const onAdd = () => {
  type.value = 'add'
  dialogVisible.value = true
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认撤销', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    deleteBill(row.billId).then((response) => {
      ElMessage.success('撤销成功')
      getList()
    })
  })
}

const tableRef = ref()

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
  queryParams.projectId = route.query.projectId
  listBill(Object.assign({}, queryParams, pagination)).then((response) => {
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
