<template>
  <PageWrapLayout class="page-hide-expand-btn">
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
          size="small"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          v-hasPermi="['coffeemini:giftCard:add']"
          >新增</el-button
        >
      </template>

      <template #cardType="scope">
        <EnumTag :mapping="cardTypeOptionsMapping" name="cardType" :scope="scope" />
      </template>

      <template #usedCount="scope">
        <span v-if="scope.row">{{
          `${scope.row.unUsedCount || 0} / ${scope.row.waitRecordingCount || 0} / ${scope.row.waitReceiveCount || 0} / ${scope.row.usedCount || 0}`
        }}</span>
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
                @click="onEdit(scope.row, 'view')"
                v-hasPermi="['coffeemini:giftCard:view']"
              >
                <el-icon><Edit /></el-icon> 查看礼物卡模版
              </div>
              <div
                class="btn-link"
                @click="handleCreateCard(scope.row, 'create')"
                v-hasPermi="['coffeemini:giftCard:create']"
              >
                <el-icon><Tickets /></el-icon>生成礼物卡
              </div>
              <div
                class="btn-link"
                @click="onEdit(scope.row, 'edit')"
                v-hasPermi="['coffeemini:giftCard:edit']"
              >
                <el-icon><Edit /></el-icon> 修改礼物卡模版
              </div>
              <div
                class="btn-link"
                @click="handleView(scope.row)"
                v-hasPermi="['coffeemini:giftCard:viewList']"
              >
                <el-icon><View /></el-icon>礼物卡列表
              </div>

              <div
                class="btn-link"
                @click="handleActiveCard(scope.row)"
                v-hasPermi="['coffeemini:giftCard:batchActive']"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                @click="handleDisActiveCard(scope.row)"
                v-hasPermi="['coffeemini:giftCard:batchDisActive']"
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
                :fetchApi="queryMiniCoffeeGiftTempLog"
                :isLink="true"
              />
              <div
                class="btn-link btn-link-danger"
                @click="onDel(scope.row)"
                v-hasPermi="['coffeemini:giftCard:delete']"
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
        @onSubmit="onSubmitDetail"
      />
    </template>

    <template v-if="giftCouponsDrawerVisible">
      <giftCouponsDrawer v-model="giftCouponsDrawerVisible" :data="giftCouponsDrawerData" />
    </template>

    <template v-if="createGiftCardDialogVisible">
      <createGiftCardDialog
        title="生成礼物卡"
        :hasRemark="false"
        :submitApi="generateCoffeeGiftCard"
        v-model="createGiftCardDialogVisible"
        :data="createGiftCardDialogData"
        type="create"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, watchEffect } from 'vue'
import { columns } from './constants'
import {
  saveGiftCardTemp,
  updateGiftCardTemp,
  queryGiftCardTempList,
  deleteGiftCardTemp,
  batchActive,
  batchDisActive,
  queryGiftCardTempInfo,
  generateCoffeeGiftCard,
  queryMiniCoffeeGiftTempLog,
  cardTypeOptionsMapping
} from '@/apis/coffeemini/giftCard'
import giftCouponsDrawer from '@views/coffeemini/giftCard/giftCouponsDrawer.vue'
import createGiftCardDialog from '@views/coffeemini/giftCard/createGiftCardDialog.vue'
import giftCardDetailDialog from '@views/coffeemini/giftCard/giftCardDetailDialog.vue'
import { boxTypeOptionsMapping } from '@/apis/gift/giftCard'
import { activeStatusOptionsMapping } from '@/apis/gift/coupon'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute, useRouter } from 'vue-router'

const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'CoffeeminiGiftCard'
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
/** 点击关联商城跳转礼物卡商城页面操作 */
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

const start =
  'https://image.liwuhez.com/gift/20250618/c86f11a551e141f495e5f28d70df96b91750224916271.png'
const suspend =
  'https://image.liwuhez.com/gift/20250618/70a7b8*1e3a6944348885538052a422841750224918540.png'
const finish =
  'https://image.liwuhez.com/gift/20250618/0aab8f12efef4f02a26da0498cf60b7d1750224921032.png'

const initTplButImgRef = ref([{ fileUrl: start }, { fileUrl: suspend }, { fileUrl: finish }])
const onAdd = () => {
  type.value = 'add'
  dialogData.value = {
    tplButImg: cloneDeep(initTplButImgRef.value)
  }
  dialogVisible.value = true
}

const onEdit = (row, btnType) => {
  if (row) {
    queryGiftCardTempInfo(row.cardTempId).then((response) => {
      if (response.resCode === '200') {
        const data = response.data
        let _tplButImg
        if (data.tplButImg) {
          _tplButImg = cloneDeep(data.tplButImg.split(',')?.map((item) => ({ fileUrl: item })))
        } else {
          _tplButImg = cloneDeep(initTplButImgRef.value)
        }
        dialogData.value = {
          ...data,

          tplButImg: _tplButImg
        }

        type.value = btnType
        dialogVisible.value = true
      }
    })
  }
}
const giftCardDetailDialogRef = ref()
const onSubmitDetail = (formData) => {
  let func = saveGiftCardTemp
  if (type.value === 'edit') {
    func = updateGiftCardTemp
  }

  if (formData.tplButImg) {
    formData.tplButImg = formData.tplButImg.map((item) => item?.fileUrl).join(',')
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
const handleCreateCard = (row) => {
  createGiftCardDialogData.value = {
    cardTempId: row.cardTempId,
    subtitle: row.cardTempName
  }
  createGiftCardDialogVisible.value = true
}
const giftCouponsDrawerVisible = ref(false)
const giftCouponsDrawerData = ref()
const handleView = (row) => {
  giftCouponsDrawerData.value = row
  giftCouponsDrawerVisible.value = true
}
const handleActiveCard = (row) => {
  let data = {
    cardTempId: row.cardTempId
  }
  ElMessageBox.confirm('是否确认批量激活"' + row.cardTempName + '"的礼物卡?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    batchActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量激活成功条数：${response.data.updateCount}`, `批量激活结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}
/** 关闭礼物卡按钮操作 */
const handleDisActiveCard = (row) => {
  ElMessageBox.prompt(row.cardTempName, '批量关闭', {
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
      operateRemark: value
    }
    batchDisActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessageBox.alert(`批量关闭成功条数：${response.data.updateCount}`, `批量关闭结果`, {
          confirmButtonText: '确定'
        })
      }
    })
  })
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.cardTempName + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    deleteGiftCardTemp({
      cardTempId: row.cardTempId
    }).then((response) => {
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

  queryGiftCardTempList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
