<template>
  <PageWrapLayout>
    <div class="back-icon" @click="goBack">
      <el-icon><ArrowLeft /></el-icon>返回
    </div>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      searchPaddingLeft="24px"
      ref="tableRef"
      rowKey="rechargeCardId"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['applets:rechargeCard:editDate']"
          type="primary"
          icon="clock"
          size="small"
          :disabled="!multiple"
          @click="handleEditDate"
          >修改有效期
        </el-button>

        <el-button
          v-hasPermi="['applets:rechargeCard:active']"
          type="success"
          icon="folder-checked"
          size="small"
          :disabled="!multiple"
          @click="handleActiveCard"
          >批量激活
        </el-button>

        <el-button
          v-hasPermi="['applets:rechargeCard:disActive']"
          type="warning"
          icon="folder-delete"
          size="small"
          :disabled="!multiple"
          @click="handleDisActiveCard"
          >批量关闭
        </el-button>

        <el-button
          v-hasPermi="['applets:rechargeCard:export']"
          type="primary"
          icon="download"
          size="small"
          @click="handleExport"
          :loading="exportLoading"
          :disabled="exportLoading"
          >导出</el-button
        >
      </template>
      <template #cardStatus="scope">
        <EnumTag :mapping="cardStatusOptionsMapping" name="cardStatus" :scope="scope" />
      </template>
    </TableWithSearchForm>

    <template v-if="createCardFormDialogVisible">
      <createCardFormDialog
        v-model="createCardFormDialogVisible"
        :data="createCardFormDialogData"
        :type="cardType"
        :submitApi="editDateCard"
        title="修改有效期"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { columns } from './cardConstants'
import {
  listRechargeCard,
  batchActiveRechargeCard,
  batchDisActiveRechargeCard,
  editDateCard,
  cardStatusOptionsMapping
} from '@/apis/applets/recharge'
import { onCommonExport } from '@/utils'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'
defineOptions({
  name: 'RechargeCard'
})
const router = useRouter()
const route = useRoute()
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
let selectTableRow = ref([])
const multiple = computed(() => !!selectTableRow.value.length)
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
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
const goBack = () => {
  router.go(-1)
}
const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  const rechargeTempId = route.query.rechargeTempId
  if (rechargeTempId) queryParams.rechargeTempId = rechargeTempId
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/recharge/rechargeCard/exportExcel',
    confirmTitle: '是否确认导出所有充值卡列表数据?',
    downloadTitle: '充值卡列表'
  })
}
/** 激活礼券按钮操作 */
const handleActiveCard = () => {
  let data = selectTableRow.value.map((item) => item.rechargeCardId)
  ElMessageBox.confirm('是否确认批量激活充值卡?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchActiveRechargeCard(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = () => {
  let ids = selectTableRow.value.map((item) => item.rechargeCardId)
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
      rechargeCardIdList: ids,
      cardRemark: value
    }
    batchDisActiveRechargeCard(data).then((response) => {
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
const handleEditDate = () => {
  let ids = selectTableRow.value.map((item) => item.rechargeCardId)
  createCardFormDialogData.value = {
    rechargeCardIdList: ids
  }
  cardType.value = 'editDate'
  createCardFormDialogVisible.value = true
}

const reset = (isNotNeedFetch) => {
  pagination.value = initParamsRef.value
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  const rechargeTempId = route.query.rechargeTempId
  if (rechargeTempId) queryParams.rechargeTempId = rechargeTempId
  listRechargeCard(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
      } else if (item.name === 'cardCode' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.minCardCode = item?.value?.[0]
        searchParams.maxCardCode = item?.value?.[1]
        delete searchParams.cardCode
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
