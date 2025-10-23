<template>
  <PageWrapLayout class="page-hide-expand-btn">
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      :hasExpand="true"
      :showRow="2"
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
          size="small"
          v-hasPermi="['gift:giftCard:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          >新增</el-button
        >
      </template>
      <template #projectNo="scope">
        <span class="link" @click="handleProject(scope.row.projectId)">{{
          scope.row.projectNo
        }}</span>
      </template>
      <template #mallName="scope">
        <span class="link" @click="handleMallName(scope.row.mallType, scope.row)">
          <Tooltip :content="scope.row.mallName" :row="2"></Tooltip>
        </span>
      </template>
      <template #boxShowName="scope">
        <Tooltip :content="scope.row.boxShowName" :row="2"></Tooltip>
      </template>
      <template #overdueMallStatus="scope">
        <EnumTag :mapping="activeStatusOptionsMapping" name="overdueMallStatus" :scope="scope" />
      </template>
      <template #boxType="scope">
        <EnumTag :mapping="boxTypeOptionsMapping" name="boxType" :scope="scope" />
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
                v-hasPermi="['gift:giftCard:create']"
                @click="handleCreateCard(scope.row, 'create')"
              >
                <el-icon><Tickets /></el-icon>生成礼券
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:see']"
                @click="onView(scope.row, 'view')"
              >
                <el-icon><Edit /></el-icon> 查看礼券模版
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:edit']"
                @click="onView(scope.row, 'edit')"
              >
                <el-icon><Edit /></el-icon> 修改礼券模版
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:view']"
                @click="handleView(scope.row)"
              >
                <el-icon><View /></el-icon>礼券列表
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:editDate']"
                @click="handleCreateCard(scope.row, 'editDate')"
              >
                <el-icon><Clock /></el-icon>批量修改有效期
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:active']"
                @click="handleActiveCard(scope.row)"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:disActive']"
                @click="handleDisActiveCard(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon> 批量关闭
              </div>
              <div
                class="btn-link"
                v-hasPermi="['gift:giftCard:limitLog']"
                @click="handleLimitLogList(scope.row)"
              >
                <el-icon><Document /></el-icon>礼券延期记录
              </div>
              <div
                v-hasPermi="['gift:giftCard:register']"
                v-if="scope.row.registrationInfoSwitch === 0"
                class="btn-link"
                @click="handleCheckRegisterDataView(scope.row)"
              >
                <el-icon><Document /></el-icon>登记校验数据管理
              </div>

              <ViewLogButton
                :data="{
                  ...scope.row,
                  title: scope.row.boxShowName
                }"
                :params="{
                  boxTempId: scope.row.boxTempId
                }"
                :fetchApi="queryBoxTempLog"
                :isLink="true"
              />
              <div
                class="btn-link btn-link-danger"
                v-hasPermi="['gift:giftCard:remove']"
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
      <giftCardDetailDialog
        ref="giftCardDetailDialogRef"
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        :title="type === 'add' ? '添加礼券模板' : type === 'edit' ? '修改礼券模板' : '查看'"
        @onSubmit="onSubmitDetail"
      />
    </template>
    <template v-if="createGiftCardDialogVisible">
      <createGiftCardDialog
        :title="createGiftCardDialogData.cardType === 'create' ? '生成礼券' : '批量修改有效期'"
        :hasRemark="createGiftCardDialogData.cardType === 'editDate'"
        :submitApi="
          createGiftCardDialogData.cardType === 'create'
            ? generateGiftCard
            : batchUpdateBoxLimitByBoxIdList
        "
        v-model="createGiftCardDialogVisible"
        :data="createGiftCardDialogData"
        :type="createGiftCardDialogData.cardType"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="printDialogVisible">
      <printDialog v-model="printDialogVisible" :data="printDialogData" :hasPrint="false" />
    </template>

    <template v-if="registrationInfoListTableDialogVisible">
      <registrationInfoListTableDialog
        v-model="registrationInfoListTableDialogVisible"
        :data="registrationInfoListTableDialogData"
      />
    </template>
    <template v-if="giftCouponsDrawerVisible">
      <giftCouponsDrawer v-model="giftCouponsDrawerVisible" :data="giftCouponsDrawerData" />
    </template>
    <template v-if="limitLogDrawerVisible">
      <limitLogDrawer v-model="limitLogDrawerVisible" :data="limitLogDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, watchEffect } from 'vue'
import giftCardDetailDialog from '@views/gift/giftCard/giftCardDetailDialog.vue'
import giftCouponsDrawer from '@views/gift/giftCard/giftCouponsDrawer.vue'
import registrationInfoListTableDialog from '@views/gift/giftCard/registrationInfoListTableDialog.vue'
import createGiftCardDialog from '@views/gift/components/createGiftCardDialog.vue'
import printDialog from '@views/components/printDialog.vue'
import limitLogDrawer from '@views/gift/giftCard/limitLogDrawer.vue'
import { columns } from './constants'
import {
  addGiftCard,
  updateGiftCard,
  listGiftCard,
  getGiftCard,
  delCardTemp,
  giftCardBatchActive,
  giftCardBatchDisActive,
  batchUpdateBoxLimitByBoxIdList,
  generateGiftCard,
  queryRegistrationJSon,
  queryBoxTempLog
} from '@/apis/gift/giftCard'
import { boxTypeOptionsMapping } from '@/apis/gift/giftCard'
import { activeStatusOptionsMapping } from '@/apis/gift/coupon'
import { getPrintInfo } from '@/apis/project/order'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'GiftCard'
})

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
/** 点击关联商城跳转礼券商城页面操作 */
const handleMallName = (mallType, row) => {
  if (mallType === 6) {
    router.push({ path: '/canteen/canteenMall' })
  } else if (mallType === 7) {
    router.push({ path: '/gift/overdue' })
  } else {
    router.push({ path: '/gift/coupon', query: { mallName: row.mallName } })
  }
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
}

const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)
  if (index > -1) baseColumns[index].value = undefined
  if (!isNotNeedFetch) getList()
}
const dialogData = ref()
const dialogVisible = ref(false)
const type = ref()
const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const giftCouponsDrawerVisible = ref(false)
const giftCouponsDrawerData = ref()
const handleView = (row) => {
  giftCouponsDrawerData.value = row
  giftCouponsDrawerVisible.value = true
}

const limitLogDrawerVisible = ref(false)
const limitLogDrawerData = ref()
const handleLimitLogList = (row) => {
  limitLogDrawerData.value = row
  limitLogDrawerVisible.value = true
}

const onView = (row, operationType) => {
  if (row) {
    getGiftCard(row.boxTempId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = operationType
        dialogVisible.value = true
      }
    })
  }
}
const registrationInfoListTableDialogVisible = ref(false)
const registrationInfoListTableDialogData = ref()
const handleCheckRegisterDataView = (row) => {
  const boxTempId = row.boxTempId

  queryRegistrationJSon({ boxTempId }).then((response) => {
    giftCardDetailDialogRef.value?.setLoading(false)
    if (response.resCode == '200') {
      registrationInfoListTableDialogData.value = {
        list: response.data || [],
        boxTempId
      }
      registrationInfoListTableDialogVisible.value = true
    }
  })
}

const giftCardDetailDialogRef = ref()
const onSubmitDetail = (formData) => {
  let func = addGiftCard
  if (type.value === 'edit') {
    func = updateGiftCard
  }
  func(formData).then((response) => {
    giftCardDetailDialogRef.value?.setLoading(false)
    if (response.resCode == '200') {
      giftCardDetailDialogRef.value?.close()
      ElMessage.success(type.value === 'add' ? '新增成功' : '修改成功')
      onRefresh()
    }
  })
}
const createGiftCardDialogVisible = ref(false)
const createGiftCardDialogData = ref()
const handleCreateCard = (row, type) => {
  createGiftCardDialogData.value = {
    boxTempId: row.boxTempId,
    boxShowName: row.boxShowName,
    cardType: type,
    subtitle: row.boxShowName
  }

  createGiftCardDialogVisible.value = true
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
const handleActiveCard = (row) => {
  let data = {
    boxTempId: row.boxTempId,
    boxShowName: row.boxShowName
  }
  ElMessageBox.confirm('是否确认批量激活"' + row.boxShowName + '"的礼券?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    giftCardBatchActive(data).then((response) => {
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
  ElMessageBox.prompt(row.boxShowName, '批量关闭', {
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
      boxTempId: row.boxTempId,
      operateRemark: value
    }
    giftCardBatchDisActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量激活关闭条数：${response.data.updateCount}`, `批量关闭结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.boxShowName + '"的数据?', '礼券删除', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delCardTemp(row.boxTempId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()

  listGiftCard(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
        searchParams[item.name] = item?.type === 'number' ? +item?.value : item?.value
      }
    }
  }
  return searchParams
}

watchEffect(() => {
  const value = route.query.projectNo
  if (value) {
    const index = baseColumns.findIndex((item) => item.name === 'projectNo' && item.search === true)
    if (index > -1) baseColumns[index].value = value
  }
})

onActivated(() => {
  getList()
})
</script>
