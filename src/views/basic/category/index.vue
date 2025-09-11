<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['basic:category:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #PlatformDetailImg="scope">
        <el-image
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.PlatformDetailImg"
          :preview-src-list="[scope.row.PlatformDetailImg]"
        >
        </el-image>
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['basic:category:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['basic:category:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <categoryDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        :cgOptions="cgOptions"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listCategory, getCategory, delCategory, getBuyer } from '@/apis/basic/category'
import categoryDetailDialog from '@views/basic/category/categoryDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'BasicCategory'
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row, acitonType) => {
  if (row) {
    getCategory(row.categoryId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = acitonType
        dialogVisible.value = true
      }
    })
  }
}
const tableRef = ref()
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delCategory(row.categoryId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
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
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listCategory(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}
const cgOptions = ref([])
const getBuyerData = () => {
  getBuyer().then((response) => {
    if (response.resCode === '200') {
      cgOptions.value = response.data.buyerList.map((item) => ({
        label: item.cgName,
        value: item.cgId
      }))
    }
  })
}

onMounted(() => {
  getBuyerData()
  getList()
})
</script>
