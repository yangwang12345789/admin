<template>
  <TabTable
    :loading="loading"
    :columns="baseColumns"
    :data="list"
    :total="total"
    :pagination="pagination"
    :max-height="400"
    ref="tableRef"
    class="active-table"
    :tabsOptions="tabsActiveOptions"
    :tabActiveName="tabActiveName"
    @tabClick="onTabClick"
    @size-change="onSizeChange"
    @page-change="onPageChange"
  >
    <template #btn>
      <el-button class="filter-item" type="primary" icon="plus" size="small" @click="handleAdd"
        >新增</el-button
      >
    </template>
    <template #activeImg="scope">
      <div v-if="scope.row && scope.row.activeImg">
        <el-image
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.activeImg"
          :preview-src-list="[scope.row.activeImg]"
          :z-index="10000"
        />
      </div>

      <span v-else>-</span>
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
    <template #activeType="scope">
      <EnumTag
        :mapping="activeTypeOptionsMapping"
        name="activeType"
        :scope="scope"
        :isSpan="true"
      />
    </template>
    <template #activeStatus="scope">
      <el-switch
        v-model="scope.row.activeStatus"
        :active-value="1"
        :inactive-value="0"
        @change="(v) => handleStatusChange(scope.row, v)"
      ></el-switch>
      <EnumTag
        :mapping="activeStatusOptionsMapping"
        name="activeStatus"
        :scope="scope"
        :isSpan="true"
      />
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
      <div class="flex flex-center">
        <el-button size="small" link type="primary" icon="edit" @click="handleUpdate(scope.row)"
          >修改</el-button
        >
        <el-button
          v-show="scope.row.activeJump === 2"
          size="small"
          link
          type="primary"
          icon="view"
          @click="handleConnect(scope.row)"
          >商品配置</el-button
        >
        <el-button size="small" link type="danger" icon="delete" @click="handleDelete(scope.row)"
          >删除</el-button
        >
      </div>
    </template>
  </TabTable>
  <template v-if="activityFormDialogVisible">
    <activityFormDialog
      v-model="activityFormDialogVisible"
      :data="activityFormDialogData"
      :type="type"
      :mallId="mallId"
      @onRefresh="onRefresh"
    />
  </template>

  <template v-if="goodListDrawerVisible">
    <goodListDrawer
      v-model="goodListDrawerVisible"
      :data="goodListDrawerData"
      @onRefresh="onRefresh"
      @onRefreshPreview="onRefreshPreview"
    />
  </template>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { columns } from './activeConstants'
import {
  activeConnectDelete,
  activeFloorOptionsMapping,
  activeJumpOptionsMapping,
  activeTypeOptionsMapping,
  activeStatusOptionsMapping
} from '@/apis/gift/coupon'
import { tabsActiveOptions } from '@/apis/gift/active'
import {
  giftActiveList,
  updateMallActiveSort,
  updateMallActiveStatus,
  mallActiveInfo
} from '@/apis/gift/coupon'
import useCommonMixins from '@/hooks/useCommonMixins'
import activityFormDialog from '@views/gift/coupon/activityFormDialog.vue'
import goodListDrawer from '@views/gift/coupon/goodListDrawer.vue'
const { numberFn } = useCommonMixins()
import { ElMessageBox, ElMessage } from 'element-plus'

const props = defineProps({
  activeFloor: {
    type: Number
  },
  mallId: {
    type: Number
  },
  showTotalLength: {
    type: Number
  },
  mallName: {
    type: String
  }
})
const emit = defineEmits(['onRefreshPreview'])

const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

let pagination = ref({
  pageNum: 1,
  pageSize: 10,
  activeFloor: props.activeFloor,
  activeStatus: '1'
})

const tabActiveName = ref('active')
const cancleRef = ref({})
const onTabClick = (tab) => {
  const _filter = tabsActiveOptions.find((item) => item.name === tab.paneName)
  pagination.value = {
    pageNum: 1,
    pageSize: 10,
    activeFloor: props.activeFloor,
    activeStatus: _filter.value !== '' ? _filter.value.toString() : '1'
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  getList()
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
  emit('onRefreshPreview')
}
const onRefreshPreview = () => {
  emit('onRefreshPreview')
}
const handleStatusChange = (row, v) => {
  if (!row.mallActiveId) return
  let data = {
    mallActiveId: row.mallActiveId,
    activeStatus: v,
    activeName: row.activeName,
    mallName: props.mallName
  }
  updateMallActiveStatus(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
    }
  })
}
const sortLoseFcous = (index, row) => {
  const data = {
    mallActiveId: row.mallActiveId,
    sort: row.sort,
    activeName: row.activeName
  }
  updateMallActiveSort(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
    }
  })
}

/** 关联商品按钮操作 */
const goodListDrawerVisible = ref(false)
const goodListDrawerData = ref()
const handleConnect = (row) => {
  goodListDrawerData.value = {
    mallId: props.mallId,
    mallActiveId: row.mallActiveId,
    activeName: row.activeName
  }
  goodListDrawerVisible.value = true
}
const activityFormDialogVisible = ref(false)
const activityFormDialogData = ref()
const type = ref()
/** 新增按钮操作 */
const handleAdd = () => {
  activityFormDialogData.value = {
    mallId: props.mallId,
    activeFloor: props.activeFloor
  }
  type.value = 'add'
  activityFormDialogVisible.value = true
}
/** 修改按钮操作 */
const handleUpdate = (row) => {
  mallActiveInfo(row.mallActiveId).then((response) => {
    activityFormDialogData.value = response.data
    type.value = 'edit'
    activityFormDialogVisible.value = true
  })
}

/** 删除按钮操作 */
const handleDelete = (row) => {
  ElMessageBox.confirm('是否确认删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    activeConnectDelete(row.mallActiveId).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('删除成功')
        onRefresh()
      }
    })
  })
}

const getList = () => {
  loading.value = true
  const queryParams = {
    mallId: props.mallId
  }

  giftActiveList(Object.assign({}, queryParams, pagination.value)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onMounted(() => {
  getList()
})
</script>
<style lang="css">
.active-table .el-tabs--border-card > .el-tabs__content,
.active-table .footer .table {
  min-height: auto !important;
}
.active-table .pagination {
  padding: 10px 0 0 !important;
}
</style>
