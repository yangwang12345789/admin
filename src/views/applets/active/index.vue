<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      ref="tableRef"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #btn>
        <el-button class="filter-item" type="primary" icon="plus" size="small" @click="handleAdd"
          >新增</el-button
        >
      </template>
      <template #activeImg="scope">
        <img
          v-if="scope.row.activeImg"
          :src="scope.row.activeImg"
          style="width: 60px; height: 60px"
        />
      </template>

      <template #activeFloor="scope">
        <EnumTag
          :mapping="activeFloorOptionsMapping"
          name="activeFloor"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #activeJump="scope">
        <EnumTag
          :mapping="activeJumpOptionsMapping"
          name="activeJump"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #activeStatus="scope">
        <EnumTag :mapping="activeStatusOptionsMapping" name="activeStatus" :scope="scope" />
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
        <div class="flex">
          <el-button size="small" link type="primary" icon="edit" @click="handleUpdate(scope.row)"
            >修改</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="activityFormDialogVisible">
      <activityFormDialog
        v-model="activityFormDialogVisible"
        :data="activityFormDialogData"
        :type="type"
        :apis="{
          add: addActive,
          edit: updateActive
        }"
        @onRefresh="onRefresh"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  activeFloorOptionsMapping,
  activeJumpOptionsMapping,
  activeStatusOptionsMapping
} from '@/apis/gift/coupon'
import {
  listActive,
  getActive,
  addActive,
  updateActive,
  updateActiveSort
} from '@/apis/applets/active'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import activityFormDialog from '@views/components/activityFormDialog.vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
const router = useRouter()

defineOptions({
  name: 'DistributorActive'
})

const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

let pagination = ref({
  pageNum: 1,
  pageSize: 10
})
const searchFormRules = reactive({})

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
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const reset = (isNotNeedFetch) => {
  pagination.value = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}

const sortLoseFcous = (index, row) => {
  const data = {
    miniActiveId: row.miniActiveId,
    sort: row.sort,
    activeName: row.activeName
  }
  updateActiveSort(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
    }
  })
}

/** 关联国家按钮操作 */
const handleCountry = (row, type) => {
  router.push({ path: '/applets/activeCountry', query: { miniActiveId: row.miniActiveId } })
}
/** 关联商品按钮操作 */
const handleConnect = (row, type) => {
  router.push({
    path: '/applets/activeGoods',
    query: { miniActiveId: row.miniActiveId, name: row.activeName }
  })
}
const activityFormDialogVisible = ref(false)
const activityFormDialogData = ref()
const type = ref()
/** 新增按钮操作 */
const handleAdd = () => {
  activityFormDialogData.value = {}
  type.value = 'add'
  activityFormDialogVisible.value = true
}
/** 修改按钮操作 */
const handleUpdate = (row) => {
  getActive(row.miniActiveId).then((response) => {
    activityFormDialogData.value = response.data
    type.value = 'edit'
    activityFormDialogVisible.value = true
  })
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  listActive(Object.assign({}, queryParams, pagination.value)).then((response) => {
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
