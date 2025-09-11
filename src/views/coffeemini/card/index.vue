<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      searchPaddingLeft="40px"
      ref="tableRef"
      :pagination="pagination"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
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
      <template #cardType="scope">
        <EnumTag :mapping="coffeeCardTypeOptionsMapping" name="cardType" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:see']"
                @click="handleUpdate(scope.row, 'view')"
              >
                <el-icon><View /></el-icon> 查看卡券模版
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:editTime']"
                @click="handleEditDate(scope.row)"
              >
                <el-icon><Clock /></el-icon>修改有效期
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:view']"
                @click="handleView(scope.row)"
              >
                <el-icon><View /></el-icon> 卡券列表
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:edit']"
                @click="handleUpdate(scope.row, 'edit')"
              >
                <el-icon><Edit /></el-icon> 修改卡券模版
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:active']"
                @click="handleActiveCard(scope.row, 'edit')"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:disActive']"
                @click="handleDisActiveCard(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon> 批量关闭
              </div>
              <!-- <div
                class="btn-link"
                v-hasPermi="['coffeemini:card:limitLog']"
                @click="handleLimitLogList(scope.row)"
              >
                <el-icon><Document /></el-icon> 卡券延期记录
              </div> -->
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
              <!-- <div
                class="btn-link btn-link-danger"
                v-hasPermi="['coffeemini:card:remove']"
                @click="handleDelete(scope.row)"
              >
                <el-icon><Delete /></el-icon> 删除
              </div> -->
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
      </createCardFormDialog>
    </template>
    <template v-if="codeDrawerVisible">
      <codeDrawer v-model="codeDrawerVisible" :data="codeDrawerData" />
    </template>

    <template v-if="limitLogDrawerVisible">
      <limitLogDrawer v-model="limitLogDrawerVisible" :data="limitLogDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, watchEffect, nextTick } from 'vue'
import { columns } from './constants'
import {
  listCardTemp,
  getCardTemp,
  delCardTemp,
  updateLimitTimeCardTemp,
  cardTempBatchActive,
  cardTempBatchDisActive,
  queryCardTempLogList,
  coffeeCardTypeOptionsMapping
} from '@/apis/coffeemini/card'
import cardDetailDialog from '@views/coffeemini/card/cardDetailDialog.vue'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import codeDrawer from '@views/coffeemini/card/codeDrawer.vue'
import limitLogDrawer from '@views/coffeemini/card/limitLogDrawer.vue'
import printDialog from '@views/components/printDialog.vue'
import { getPrintInfo } from '@/apis/project/order'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
  name: 'CoffeeMiniCardTemp'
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

const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()
const handleEditDate = (row) => {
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

/** 礼券延期记录按钮操作 */

const limitLogDrawerVisible = ref(false)
const limitLogDrawerData = ref()
const handleLimitLogList = (row) => {
  limitLogDrawerData.value = row
  limitLogDrawerVisible.value = true
}

/** 修改按钮操作 */
const dialogVisible = ref(false)
const type = ref()
let dialogData = ref({})
const handleUpdate = (row, _type) => {
  getCardTemp(row.cardTempId).then((response) => {
    if (response.resCode === '200') {
      dialogData.value = response.data
      type.value = _type
      dialogVisible.value = true
    }
  })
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
  listCardTemp(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

watchEffect(() => {
  const value = route.query.projectNo
  if (value) {
    const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)
    if (index > -1) if (index > -1) baseColumns[index].value = value
  }
})

onActivated(() => {
  getList()
})
</script>
