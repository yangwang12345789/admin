<template>
  <PageWrapLayout>
    <div class="flex">
      <div class="left">
        <div
          v-for="item in tagList"
          :class="{ item: true, active: item.typeId === tabActive }"
          :key="item.typeId"
          @click="onClickTab(item)"
        >
          {{ item.typeName }}
        </div>
      </div>
      <div class="right">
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
              v-hasPermi="['sys:tag:add']"
              size="small"
              class="filter-item"
              type="primary"
              icon="plus"
              @click="onAdd"
              >新增</el-button
            >
          </template>
          <template #operation="scope">
            <div class="flex">
              <el-button
                size="small"
                v-hasPermi="['sys:tag:edit']"
                type="primary"
                link
                icon="edit"
                @click="onEdit(scope.row)"
                >修改</el-button
              >
              <el-button
                v-hasPermi="['sys:tag:del']"
                size="small"
                type="danger"
                link
                icon="delete"
                @click="onDel(scope.row)"
                >删除</el-button
              >
            </div>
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
        </TableWithSearchForm>
      </div>
    </div>
    <template v-if="dialogVisible">
      <tagDetailDialog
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
  queryDictTypeList,
  queryDictItemList,
  queryDictItemInfo,
  deleteDictItem
} from '@/apis/system/tag'
import tagDetailDialog from '@views/system/tag/tagDetailDialog.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()

defineOptions({
  name: 'SystemTag'
})
const tagList = ref([])
const tabActive = ref()
const dialogVisible = ref(false)
let dialogData = ref()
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
    pageSize: 10,
    typeId: pagination.typeId
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}

const onRefresh = () => {
  getList()
}
const sortLoseFcous = (index, row) => {
  const data = {
    id: row.id,
    sort: row.sort
  }
  // updateMallActiveGoodsSort(data).then((response) => {
  //   if (response.resCode === '200') {
  //     ElMessage.success('修改成功')
  //     onRefresh()
  //   }
  // })
}

const onClickTab = (item) => {
  if (tabActive.value === item.typeId) return

  tabActive.value = item.typeId

  pagination = {
    pageNum: 1,
    pageSize: 10,
    typeId: item.typeId
  }

  onRefresh()
}
const getList = () => {
  const queryParams = getFormParams()
  queryDictItemList(
    Object.assign({ typeId: tabActive.value }, queryParams, pagination),
    cancleRef
  ).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

const getTypeList = () => {
  loading.value = true
  return queryDictTypeList().then((res) => {
    if (res.resCode === '200') {
      tagList.value = res.data || []
      tabActive.value = res.data[0]?.typeId
    }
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

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {
    typeId: tabActive.value
  }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    queryDictItemInfo(row.itemId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = {
          ...response.data,
          typeId: tabActive.value
        }
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.itemValue + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    deleteDictItem(row.itemId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
}

onActivated(async () => {
  await getTypeList()
  getList()
})
</script>

<style scoped lang="scss">
.flex {
  align-items: flex-start;
}
.left {
  background-color: #fff;
  padding: 20px;
  width: 300px;
  flex-shrink: 0;
  margin-right: 20px;
  height: 100%;
  min-height: calc(100vh - 120px);
}
.right {
  flex: 1;
}
.item {
  line-height: 3;
  cursor: pointer;
  &.active {
    color: var(--el-color-primary);
  }
}
</style>
