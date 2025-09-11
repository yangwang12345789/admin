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
        <el-button
          v-hasPermi="['applets:recharge:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd"
          >新增</el-button
        ></template
      >
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['applets:recharge:create']"
                @click="handleCreateCard(scope.row, 'create')"
              >
                <el-icon><Postcard /></el-icon> 生成充值卡
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:recharge:editDate']"
                @click="handleCreateCard(scope.row, 'editDate')"
              >
                <el-icon><Clock /></el-icon> 修改日期
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:recharge:view']"
                @click="handleView(scope.row)"
              >
                <el-icon><View /></el-icon> 查看
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:recharge:edit']"
                @click="onEdit(scope.row)"
              >
                <el-icon><Edit /></el-icon> 修改
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:recharge:active']"
                @click="handleActiveCard(scope.row)"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:recharge:disActive']"
                @click="handleDisActiveCard(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon> 批量关闭
              </div>
              <div
                class="btn-link btn-link-danger"
                v-hasPermi="['applets:recharge:remove']"
                @click="onDel(scope.row)"
              >
                <el-icon><Delete /></el-icon> 删除
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <rechargeDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="createCardFormDialogVisible">
      <createCardFormDialog
        v-model="createCardFormDialogVisible"
        :data="createCardFormDialogData"
        :type="cardType"
        :submitApi="cardType === 'create' ? generateRecharge : editRechargeDate"
        :title="cardType === 'create' ? '生成充值卡' : '修改日期'"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import {
  listRecharge,
  getRecharge,
  delRecharge,
  rechargeBatchActive,
  rechargeBatchDisActive,
  editRechargeDate,
  generateRecharge
} from '@/apis/applets/recharge'
import rechargeDetailDialog from '@views/applets/recharge/rechargeDetailDialog.vue'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
defineOptions({
  name: 'RechargeList'
})
const router = useRouter()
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

const onSizeChange = (val) => {
  pagination.value.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
  getList()
}
const tableRef = ref()
const onRefresh = () => {
  getList()
}

const dialogData = ref()
const dialogVisible = ref(false)
const type = ref()
const onAdd = () => {
  dialogData.value = {}
  type.value = 'add'
  dialogVisible.value = true
}

const onEdit = (row) => {
  getRecharge(row.rechargeTempId).then((response) => {
    dialogData.value = response.data
    type.value = 'edit'
    dialogVisible.value = true
  })
}
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delRecharge(row.rechargeTempId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}

/** 激活礼券按钮操作 */
const handleActiveCard = (row) => {
  let data = {
    rechargeTempId: row.rechargeTempId,
    rechargeTempName: row.rechargeTempName
  }
  ElMessageBox.confirm('是否确认批量激活"' + row.rechargeTempName + '"的卡券?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    rechargeBatchActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = (row) => {
  ElMessageBox.prompt('', '是否确认批量关闭充值卡', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    inputType: 'textarea',
    inputPlaceholder: '请输入备注',
    inputErrorMessage: '备注不能为空',
    inputValidator: (v) => {
      return !!v
    }
  }).then(({ value }) => {
    const data = {
      rechargeTempId: row.rechargeTempId,
      rechargeTempName: row.rechargeTempName,
      boxRemark: value
    }
    rechargeBatchDisActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('关闭成功')
      }
    })
  })
}
const cardType = ref()
const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()
const handleCreateCard = (row, type) => {
  createCardFormDialogData.value = {
    rechargeTempId: row.rechargeTempId,
    rechargeTempName: row.rechargeTempName
  }
  cardType.value = type
  createCardFormDialogVisible.value = true
}
/** 查看按钮操作 */
const handleView = (row) => {
  router.push({ path: '/applets/rechargeCard', query: { rechargeTempId: row.rechargeTempId } })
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
  listRecharge(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
