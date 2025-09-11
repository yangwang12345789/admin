<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tableAttr="tableAttr"
      rowKey="miniCid"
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
          v-hasPermi="['coffeemini:category:add']"
          type="primary"
          @click="onAdd()"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #type="scope">
        <span v-show="scope.row.type == 1">一级分类</span>
        <span v-show="scope.row.type == 2">二级分类</span>
      </template>
      <template #categoryImg="scope">
        <el-image
          :preview-teleported="true"
          style="width: 60px; height: 60px; border-radius: 5px"
          :src="scope.row.categoryImg"
          :preview-src-list="[scope.row.categoryImg]"
        >
        </el-image>
      </template>
      <template #sort="scope">
        <Input
          v-model="scope.row.sort"
          @input="
            numberFn({
              data: list,
              name: `[${scope.$index}].sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          @blur="sortLoseFcous(scope.$index, scope.row)"
        />
      </template>
      <template #operation="scope">
        <div class="flex flex-left">
          <el-button
            v-show="scope.row.parentId == 0"
            v-hasPermi="['coffeemini:category:addTwo']"
            size="small"
            link
            type="primary"
            icon="plus"
            @click="onAdd(scope.row)"
            >新增二级分类</el-button
          >
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['coffeemini:category:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['coffeemini:category:delete']"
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
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import useCommonMixins from '@/hooks/useCommonMixins'
import { handleTree } from '@/utils'
const { numberFn } = useCommonMixins()
import {
  listCategory,
  getCategory,
  delCategory,
  updateCategorySort
} from '@/apis/coffeemini/category'
import categoryDetailDialog from '@views/coffeemini/category/categoryDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'CoffeeminiCategory'
})
const tableAttr = {
  'tree-props': { children: 'children', hasChildren: 'hasChildren' }
}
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
const sortLoseFcous = (index, row) => {
  const data = {
    miniCid: row.miniCid,
    sort: row.sort
  }
  updateCategorySort(data).then((response) => {
    if (response.resCode !== '200') return
    ElMessage.success('修改成功')
    onRefresh()
  })
}
const onAdd = (row) => {
  type.value = 'add'
  dialogData.value = {
    type: 1,
    parentId: 0
  }
  if (row?.miniCid) {
    dialogData.value = { parentId: row.miniCid, type: 2 }
  }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getCategory(row.miniCid).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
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
    delCategory(row.miniCid).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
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
  listCategory(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = handleTree(response.data?.list || [], 'miniCid')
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
