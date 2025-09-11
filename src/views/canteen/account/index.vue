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
          v-hasPermi="['canteen:account:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd"
          >新增</el-button
        >
      </template>

      <template #accountStatus="scope">
        <EnumTag :mapping="accountStatusOptionsMapping" name="accountStatus" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div class="btn-link" v-hasPermi="['canteen:account:edit']" @click="onEdit(scope.row)">
              <el-icon><edit /></el-icon> 修改
            </div>
            <div
              v-hasPermi="['canteen:account:recharge']"
              class="btn-link"
              @click="handleRecharge(scope.row)"
            >
              <el-icon><folder-add /></el-icon> 充值
            </div>
            <div
              class="btn-link"
              v-hasPermi="['canteen:account:deduct']"
              @click="handleDeduct(scope.row)"
            >
              <el-icon><folder-remove /></el-icon> 扣款
            </div>
            <div
              class="btn-link"
              v-hasPermi="['canteen:account:receive']"
              @click="handleReceive(scope.row)"
            >
              <el-icon><folder-remove /></el-icon> 回款
            </div>

            <div
              size="small"
              class="btn-link"
              v-hasPermi="['canteen:account:viewLog']"
              @click="handleViewLog(scope.row)"
            >
              <el-icon><view /></el-icon> 查看账号记录
            </div>
          </template>
        </el-dropdown></template
      >
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <accountDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>

    <template v-if="accountLogDialogVisible">
      <accountLogDialog v-model="accountLogDialogVisible" :data="accountLogDialogData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import {
  listAccount,
  getAccount,
  accountRecharge,
  accountDeduct,
  receiveMoney,
  accountStatusOptionsMapping
} from '@/apis/canteen/account'
import accountDetailDialog from '@views/canteen/account/accountDetailDialog.vue'
import accountLogDialog from '@views/canteen/account/accountLogDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'CanteenAccount'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = {
  pageNum: 1,
  pageSize: 10
}
let pagination = reactive(initParmas)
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

const tableRef = ref()
const onRefresh = () => {
  getList()
}
const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}
const accountLogDialogVisible = ref(false)
const accountLogDialogData = ref()
const handleViewLog = (row) => {
  accountLogDialogVisible.value = true
  accountLogDialogData.value = {
    canteenAccountId: row.canteenAccountId,
    subtitle: row.canteenName
  }
}
const onEdit = (row) => {
  if (row) {
    getAccount(row.canteenAccountId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

/** 充值按钮操作 */
const handleRecharge = (row) => {
  ElMessageBox.prompt(row.canteenName, '账户充值', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入充值金额',
    inputType: 'text'
  })
    .then(({ value }) => {
      let data = {
        canteenAccountId: row.canteenAccountId,
        loginAccount: row.loginAccount,
        availableMoney: value
      }
      accountRecharge(data).then((response) => {
        if (response.resCode === '200') {
          ElMessage.success('充值成功')
          onRefresh()
        }
      })
    })
    .catch(() => {
      // 取消
    })
}
/** 扣款按钮操作 */
const handleDeduct = (row) => {
  ElMessageBox.prompt(row.canteenName, '账户扣款', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入扣款金额',
    inputType: 'text'
  }).then(({ value }) => {
    let data = {
      canteenAccountId: row.canteenAccountId,
      loginAccount: row.loginAccount,
      availableMoney: value
    }
    accountDeduct(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('扣款成功')
        onRefresh()
      }
    })
  })
}

/** 回款按钮操作 */
const handleReceive = (row) => {
  ElMessageBox.prompt(row.canteenName, '账户回款', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入回款金额',
    inputType: 'text'
  }).then(({ value }) => {
    let data = {
      canteenAccountId: row.canteenAccountId,
      operateMoney: value
    }
    receiveMoney(data).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('扣款成功')
        onRefresh()
      }
    })
  })
}
const reset = (isNotNeedFetch) => {
  pagination = initParmas
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listAccount(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
