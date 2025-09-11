<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :tableAttr="tableAttr"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['goods:category:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd(1)"
          >新增</el-button
        >
      </template>
      <template #type="scope">
        <span v-show="scope.row && scope.row.type === 1">一级分类</span>
        <span v-show="scope.row && scope.row.type === 2">二级分类</span>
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
      <template #cidUrl="scope">
        <img
          v-if="scope.row"
          :src="scope.row.cidUrl"
          style="width: 60px; height: 60px; border-radius: 5px"
        />
      </template>
      <template #operation="scope">
        <div class="flex flex-left">
          <el-button
            v-if="scope.row.type === 1"
            v-hasPermi="['goods:category:addTwo']"
            link
            type="primary"
            icon="plus"
            size="small"
            @click="onAdd(2, scope.row)"
            >新增二级分类</el-button
          >
          <el-button
            type="primary"
            v-hasPermi="['goods:category:edit']"
            link
            icon="edit"
            size="small"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            type="danger"
            v-hasPermi="['goods:category:delete']"
            link
            icon="delete"
            size="small"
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
import { listCategory, getCategory, delCategory, updateCategorySort } from '@/apis/goods/category'
import categoryDetailDialog from '@views/goods/category/categoryDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
defineOptions({
  name: 'Category'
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
const tableAttr = {
  'row-key': 'cid',
  'tree-props': { children: 'children' }
}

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

const sortLoseFcous = (index, row) => {
  const data = {
    cid: row.cid,
    sort: row.sort
  }
  updateCategorySort(data).then((response) => {
    ElMessage.success('修改成功')
    getList()
  })
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listCategory(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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

const onAdd = (operateType, row) => {
  type.value = 'add'

  dialogData.value = {
    parentId: row?.cid,
    type: operateType
  }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getCategory(row.cid).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.cidName + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delCategory(row.cid).then((response) => {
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
