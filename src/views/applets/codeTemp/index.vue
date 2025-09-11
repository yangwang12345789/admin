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
          v-hasPermi="['applets:codeTemp:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd"
          >新增</el-button
        >
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['applets:codeTemp:create']"
                @click="handleCreateCard(scope.row, 'create')"
              >
                <el-icon><Postcard /></el-icon> 生成
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:codeTemp:editTime']"
                @click="handleCreateCard(scope.row, 'editDate')"
              >
                <el-icon><Clock /></el-icon> 修改日期
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:codeTemp:view']"
                @click="handleView(scope.row)"
              >
                <el-icon><View /></el-icon> 查看
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:codeTemp:edit']"
                @click="onEdit(scope.row)"
              >
                <el-icon><Edit /></el-icon> 修改
              </div>
              <div
                class="btn-link btn-link-danger"
                v-hasPermi="['applets:codeTemp:export']"
                @click="handleExport(scope.row)"
              >
                <el-icon><Delete /></el-icon> 导出
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:codeTemp:active']"
                @click="handleActiveCard(scope.row)"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                v-hasPermi="['applets:codeTemp:active']"
                @click="handleDisActiveCard(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon> 批量关闭
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <codeTempDetailDialog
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
        :submitApi="cardType === 'create' ? generateCodeTemp : updateLimitTimeCodeTemp"
        :title="cardType === 'create' ? '生成礼物支票' : '修改日期'"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import {
  listCodeTemp,
  getCodeTemp,
  generateCodeTemp,
  updateLimitTimeCodeTemp,
  codeTempBatchActive,
  codeTempBatchDisActive
} from '@/apis/applets/code'
import { onCommonExport } from '@/utils'
import codeTempDetailDialog from '@views/applets/codeTemp/codeTempDetailDialog.vue'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'AppletsCodeTemp'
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
const handleView = (row) => {
  router.push({ path: '/applets/codeTempList', query: { codeTempId: row.codeTempId } })
}
const dialogData = ref()
const dialogVisible = ref(false)
const type = ref()
const onAdd = () => {
  dialogData.value = {}
  type.value = 'add'
  dialogVisible.value = true
}
const cardType = ref()
const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()
const handleCreateCard = (row, type) => {
  createCardFormDialogData.value = {
    codeTempId: row.codeTempId
  }
  cardType.value = type
  createCardFormDialogVisible.value = true
}
const onEdit = (row) => {
  getCodeTemp(row.codeTempId).then((response) => {
    dialogData.value = response.data
    type.value = 'edit'
    dialogVisible.value = true
  })
}
/** 导出按钮操作 */
const exportLoading = ref(false)
const handleExport = (row) => {
  if (exportLoading.value) return
  let queryParams = {
    codeTempId: row.codeTempId
  }
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/blessingCode/temp/exportCode',
    confirmTitle: '是否确认导出所有祝福码列表数据?',
    downloadTitle: '祝福码列表'
  })
}
/** 激活礼券按钮操作 */
const handleActiveCard = (row) => {
  ElMessageBox.confirm('是否确认批量激活code码?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    codeTempBatchActive(row.codeTempId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = (row) => {
  ElMessageBox.confirm('', '是否确认批量关闭code码', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(() => {
    codeTempBatchDisActive(row.codeTempId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('关闭成功')
      }
    })
  })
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
  listCodeTemp(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
