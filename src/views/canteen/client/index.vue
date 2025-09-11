<template>
  <PageWrapLayout>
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
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['canteen:canteen:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd"
          >新增</el-button
        >
      </template>
      <template #canteenType="scope">
        <EnumTag :mapping="canteenTypeOptionsMapping" name="canteenType" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex flex-left">
          <el-button
            v-hasPermi="['canteen:canteen:edit']"
            size="small"
            link
            type="primary"
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >

          <el-button
            v-hasPermi="['canteen:canteen:temlEdit']"
            size="small"
            link
            type="primary"
            icon="edit"
            @click="handleUpdateTeml(scope.row)"
            >礼券模板修改</el-button
          >

          <el-button
            v-if="scope.row.canteenType == 1"
            v-hasPermi="['canteen:canteen:config']"
            size="small"
            link
            type="primary"
            icon="paperclip"
            @click="handleConnect(scope.row, 'config')"
            >商品配置</el-button
          >
          <el-button
            v-hasPermi="['canteen:canteen:delete']"
            size="small"
            link
            type="danger"
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="clientDetailDialogVisible">
      <clientDetailDialog
        v-model="clientDetailDialogVisible"
        :data="clientDetailDialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="dialogVisible">
      <giftCardDetailDialog
        ref="giftCardDetailDialogRef"
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        :title="type === 'add' ? '添加礼券模板' : '修改礼券模板'"
        @onSubmit="onSubmitDetail"
      />
    </template>
    <template v-if="mallGoodsDrawerVisible">
      <mallGoodsDrawer v-model="mallGoodsDrawerVisible" :data="mallGoodsDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { spuUseTypeOptionsMapping, goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import {
  canteenTypeOptionsMapping,
  listCanteen,
  getCanteen,
  delCanteen
} from '@/apis/canteen/client'
import { getGiftCard, updateGiftCard } from '@/apis/gift/giftCard'
import clientDetailDialog from '@views/canteen/client/clientDetailDialog.vue'
import giftCardDetailDialog from '@views/gift/giftCard/giftCardDetailDialog.vue'
import mallGoodsDrawer from '@views/gift/coupon/mallGoodsDrawer.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRouter } from 'vue-router'
defineOptions({
  name: 'Client'
})
const router = useRouter()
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
const clientDetailDialogVisible = ref(false)
let clientDetailDialogData = ref({})
const onAdd = () => {
  type.value = 'add'
  clientDetailDialogData.value = {}
  clientDetailDialogVisible.value = true
}
const onEdit = (row) => {
  if (row) {
    getCanteen(row.canteenId).then((response) => {
      if (response.resCode === '200') {
        clientDetailDialogData.value = response.data
        type.value = 'edit'
        clientDetailDialogVisible.value = true
      }
    })
  }
}

const dialogData = ref()
const dialogVisible = ref(false)
const handleUpdateTeml = (row) => {
  if (row) {
    getGiftCard(row.boxTempId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const giftCardDetailDialogRef = ref()
const onSubmitDetail = (formData) => {
  updateGiftCard(formData).then((response) => {
    giftCardDetailDialogRef.value?.setLoading(false)
    if (response.resCode == '200') {
      giftCardDetailDialogRef.value?.close()
      ElMessage.success(type.value === 'add' ? '新增成功' : '修改成功')
      onRefresh()
    }
  })
}

/** 商品配置 */
const mallGoodsDrawerVisible = ref(false)
const mallGoodsDrawerData = ref()
const handleConnect = (row) => {
  mallGoodsDrawerData.value = row
  mallGoodsDrawerVisible.value = true
}

const onDel = (row) => {
  let data = {
    canteenId: row.canteenId,
    canteenName: row.canteenName
  }
  ElMessageBox.confirm('是否确认删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delCanteen(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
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
  listCanteen(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
