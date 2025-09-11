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
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['coffeemini:store:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
        >
          新增</el-button
        ></template
      >
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            size="small"
            v-hasPermi="['coffeemini:store:view']"
            link
            type="primary"
            icon="view"
            @click="handleUpdate(scope.row, 'view')"
            >查看</el-button
          >

          <el-button
            v-hasPermi="['coffeemini:store:edit']"
            size="small"
            link
            type="primary"
            icon="edit"
            @click="handleUpdate(scope.row, 'edit')"
            >编辑</el-button
          >

          <el-button
            v-hasPermi="['coffeemini:store:delete']"
            size="small"
            link
            type="danger"
            icon="delete"
            @click="handleDelete(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <storeDetailDialog
        v-model="dialogVisible"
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

import {
  queryMiniCoffeeStoreList,
  queryMiniCoffeeStoreInfo,
  deleteMiniCoffeeStore
} from '@/apis/coffeemini/store'
import storeDetailDialog from '@views/coffeemini/store/storeDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'CoffeeminiStore'
})
const dialogVisible = ref(false)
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
const cancleRef = ref({})

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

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
  queryMiniCoffeeStoreList(Object.assign({}, queryParams, pagination), cancleRef).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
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

const handleAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const handleUpdate = (row, btnType) => {
  if (row) {
    queryMiniCoffeeStoreInfo(row.storeId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = btnType
        dialogVisible.value = true
      }
    })
  }
}

const handleDelete = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.storeName + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    deleteMiniCoffeeStore({
      storeId: row.storeId
    }).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
}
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
