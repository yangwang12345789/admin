<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      ref="tableRef"
      :pagination="pagination"
      :showExpand="false"
      :hasExpand="true"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          v-hasPermi="['coffeemini:verificationCard:add']"
          >新增</el-button
        >
      </template>
      <template #projectNo="scope">
        <span
          v-if="scope.row && scope.row.projectNo"
          class="link"
          @click="handleProject(scope.row.projectId)"
          >{{ scope.row.projectNo }}</span
        >
        <span v-else>无</span>
      </template>
      <template #storeNames="scope">
        <div v-if="scope.row && scope.row.storeNames">
          {{ scope.row.storeNames.split(',').join('；') }}
        </div>
        <div v-else>-</div>
      </template>
      <template #cardType> <el-tag>上海牌线下核销卡</el-tag> </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:view']"
                @click="handleUpdate(scope.row, 'view')"
              >
                <el-icon><View /></el-icon> 查看模版
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:editTime']"
                @click="handleEditDate(scope.row)"
              >
                <el-icon><Clock /></el-icon>修改有效期
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:create']"
                @click="handleCreateCard(scope.row)"
              >
                <el-icon><Clock /></el-icon>生成核销卡
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:viewList']"
                @click="handleView(scope.row)"
              >
                <el-icon><View /></el-icon> 卡券列表
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:edit']"
                @click="handleUpdate(scope.row, 'edit')"
              >
                <el-icon><Edit /></el-icon> 修改模版
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:active']"
                @click="handleActiveCard(scope.row)"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:verificationCard:disActive']"
                @click="handleDisActiveCard(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon> 批量关闭
              </div>
              <ViewLogButton
                :data="{
                  ...scope.row,
                  title: scope.row.cardTempName
                }"
                :params="{
                  cardTempId: scope.row.cardTempId
                }"
                :fetchApi="queryCardTempLogList"
                :isLink="true"
              />
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <cardDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        @onRefresh="onRefresh"
        :type="type"
      />
    </template>
    <template v-if="printDialogVisible">
      <printDialog v-model="printDialogVisible" :data="printDialogData" :hasPrint="false" />
    </template>

    <template v-if="createCardFormDialogVisible">
      <createCardFormDialog
        v-model="createCardFormDialogVisible"
        :data="createCardFormDialogData"
        :submitApi="generateWriteOffCard"
        @onRefresh="onRefresh"
      />
    </template>

    <template v-if="editLimitTimeDialogVisible">
      <editLimitTimeFormDialog
        v-model="editLimitTimeDialogVisible"
        :data="editLimitTimeDialogData"
        type="editDate"
        :submitApi="updateLimitTimeCardTemp"
        title="修改有效期"
        @onRefresh="onRefresh"
      >
        <template #default="form">
          <el-form-item label="备注" prop="remark">
            <Input v-model="form.form.remark" type="textarea" placeholder="请输入备注" />
          </el-form-item>
        </template>
      </editLimitTimeFormDialog>
    </template>

    <template v-if="codeDrawerVisible">
      <codeDrawer v-model="codeDrawerVisible" :data="codeDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, watchEffect, nextTick } from 'vue'
import { columns } from './constants'
import {
  queryCoffeeMiniWriteOffCardTempList,
  queryCoffeeMiniCardTempInfo,
  delCardTemp,
  generateWriteOffCard,
  cardTempBatchActive,
  cardTempBatchDisActive,
  queryCardTempLogList,
  updateLimitTimeCardTemp
} from '@/apis/coffeemini/verificationCard'
import cardDetailDialog from '@views/coffeemini/verificationCard/cardDetailDialog.vue'
import createCardFormDialog from './createCardFormDialog.vue'
import editLimitTimeFormDialog from '@views/components/createCardFormDialog.vue'
import codeDrawer from '@views/coffeemini/verificationCard/codeDrawer.vue'
import printDialog from '@views/components/printDialog.vue'
import { getPrintInfo } from '@/apis/project/order'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
  name: 'VerificationCard'
})

const router = useRouter()
const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParmas = { pageNum: 1, pageSize: 10 }
let pagination = reactive(initParmas)

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
/** 激活礼券按钮操作 */
const handleActiveCard = (row) => {
  ElMessageBox.confirm('是否确认批量激活"' + row.cardTempName + '"的卡券?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    cardTempBatchActive(row.cardTempId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量激活成功条数：${response.data.updateCount}`, `批量激活结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = (row) => {
  ElMessageBox.prompt(row.cardTempName, '是否确认批量关闭卡券', {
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
      cardTempId: row.cardTempId,
      cardRemark: value
    }
    cardTempBatchDisActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量关闭成功条数：${response.data.updateCount}`, `批量关闭结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}

const handleDelete = (row) => {
  ElMessageBox.confirm('是否确认删除"' + row.cardTempName + '"的卡券?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delCardTemp(row.cardTempId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}

const editLimitTimeDialogVisible = ref(false)
const editLimitTimeDialogData = ref()
const handleEditDate = (row) => {
  editLimitTimeDialogData.value = {
    cardTempId: row.cardTempId,
    subtitle: row.cardTempName
  }
  editLimitTimeDialogVisible.value = true
}

const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()
const handleCreateCard = (row) => {
  createCardFormDialogData.value = {
    cardTempId: row.cardTempId,
    subtitle: row.cardTempName
  }
  createCardFormDialogVisible.value = true
}

const printDialogVisible = ref(false)
const printDialogData = ref(false)
const handleProject = (projectId) => {
  if (projectId === null) {
    ElMessage.warning('暂无项目信息')
    return
  }

  getPrintInfo(projectId === null ? 0 : projectId).then((response) => {
    if (response.resCode === '200') {
      printDialogVisible.value = true
      printDialogData.value = response.data || {}
      if (response.data.expectDueTime) {
        printDialogData.value.expectDueTime =
          typeof response.data?.expectDueTime === 'string'
            ? response.data?.expectDueTime.substring(0, 10)
            : null
      }
    }
  })
}

/** 查看按钮操作 */
const codeDrawerVisible = ref(false)
const codeDrawerData = ref()
const handleView = (row) => {
  codeDrawerData.value = row
  codeDrawerVisible.value = true
}

/** 修改按钮操作 */
const dialogVisible = ref(false)
const type = ref()
let dialogData = ref({})
const handleUpdate = (row, _type) => {
  queryCoffeeMiniCardTempInfo(row.cardTempId).then((response) => {
    if (response.resCode === '200') {
      const _data = response.data
      dialogData.value = {
        ..._data,
        storeIds: _data.storeIds ? _data.storeIds.split(',').map((item) => Number(item)) : []
      }
      type.value = _type
      dialogVisible.value = true
    }
  })
}

const onAdd = () => {
  dialogData.value = {}
  type.value = 'add'
  dialogVisible.value = true
}

const tableRef = ref()
const onRefresh = () => {
  getList()
}
const reset = (isNotNeedFetch) => {
  pagination = initParmas
  const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)
  if (index > -1) baseColumns[index].value = undefined

  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}

const getFormParams = () => {
  let searchParams = {}

  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value?.[0]
        searchParams.endCreateTime = item?.value?.[1]
        delete searchParams.createTime
      } else if (item.name === 'cardNo' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.minCardNo = item?.value?.[0]
        searchParams.maxCardNo = item?.value?.[1]
        delete searchParams.cardNo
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
  const queryParams = getFormParams()
  queryCoffeeMiniWriteOffCardTempList(Object.assign({}, queryParams, pagination)).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
}

onActivated(() => {
  getList()
})
</script>
