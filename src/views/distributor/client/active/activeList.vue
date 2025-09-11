<template>
  <TabTable
    :loading="loading"
    :columns="baseColumns"
    :data="list"
    :total="total"
    :pagination="pagination"
    ref="tableRef"
    class="active-table"
    :tabsOptions="tabsActiveOptions"
    :tabActiveName="tabActiveName"
    @tabClick="onTabClick"
    @size-change="onSizeChange"
    @page-change="onPageChange"
  >
    <template #btn>
      <el-button
        v-hasPermi="['client:active:addTeml']"
        class="filter-item"
        type="primary"
        icon="plus"
        size="small"
        @click="handleAdd"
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
        >
        </el-image>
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
    <template #activeStatus="scope">
      <el-switch
        v-model="scope.row.activeStatus"
        :active-value="1"
        :inactive-value="0"
        @change="(v) => handleStatusChange(scope.row, v)"
      >
      </el-switch>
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
            name: `[${scope.index}].sort`,
            isInt: true
          })
        "
        placeholder="请输入排序"
        @blur="sortLoseFcous(scope.index, scope.row)"
      />
    </template>

    <template #operation="scope">
      <div class="flex flex-center">
        <el-button
          v-hasPermi="['client:active:editTeml']"
          size="small"
          link
          type="primary"
          icon="edit"
          @click="handleUpdate(scope.row)"
          >修改</el-button
        >
        <el-button
          v-hasPermi="['client:active:goodsConfig']"
          v-show="scope.row.activeFloor !== 3 && scope.row.activeJump === 2"
          size="small"
          link
          type="primary"
          icon="view"
          @click="handleConnect(scope.row)"
          >商品配置</el-button
        >
        <el-button
          v-hasPermi="['client:active:delTeml']"
          size="small"
          link
          type="danger"
          icon="delete"
          @click="onDel(scope.row)"
          >删除</el-button
        >
        <ViewLogButton
          :data="{
            ...scope.row,
            title: scope.row.activeName
          }"
          :params="{
            mallActiveId: scope.row.mallActiveId
          }"
          :fetchApi="queryMallActiveLogList"
        />
      </div>
    </template>
  </TabTable>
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
  <template v-if="activeGoodsDrawerVisible">
    <activeGoodsDrawer
      v-model="activeGoodsDrawerVisible"
      :data="activeGoodsDrawerData"
      @onRefreshPreview="onRefreshPreview"
    />
  </template>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { columns } from './activeListConstants'
import {
  activeFloorOptionsMapping,
  activeJumpOptionsMapping,
  activeStatusOptionsMapping,
  listActive,
  getActive,
  addActive,
  updateActive,
  delActive,
  updateActiveSort,
  updateMallActiveStatus
} from '@/apis/distributor/active'
import { queryMallActiveLogList } from '@/apis/distributor/distributor'
import { tabsActiveOptions } from '@/apis/gift/active'
import activityFormDialog from '@views/distributor/client/active/activityFormDialog.vue'
import activeGoodsDrawer from '@views/distributor/client/active/activeGoodsDrawer.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { ElMessage, ElMessageBox } from 'element-plus'

const props = defineProps({
  activeFloor: {
    type: Number
  },
  mallId: {
    type: Number
  }
})
const emit = defineEmits(['onRefreshPreview'])

const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

let pagination = ref({
  mallId: props.mallId,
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
    activeStatus: _filter.value !== '' ? _filter.value.toString() : '1',
    mallId: props.mallId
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

const sortLoseFcous = (index, row) => {
  const data = {
    mallActiveId: row.mallActiveId,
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
const handleStatusChange = (row, v) => {
  if (!row.mallActiveId) return
  let data = {
    mallActiveId: row.mallActiveId,
    activeStatus: v
  }
  updateMallActiveStatus(data).then((response) => {
    if (response.resCode === '200') {
      ElMessage.success('修改成功')
      onRefresh()
    }
  })
}

/** 关联商品按钮操作 */
const activeGoodsDrawerVisible = ref(false)
const activeGoodsDrawerData = ref()
const handleConnect = (row) => {
  activeGoodsDrawerData.value = row
  activeGoodsDrawerVisible.value = true
}

const activityFormDialogVisible = ref(false)
const activityFormDialogData = ref()
const type = ref()
/** 新增按钮操作 */
const handleAdd = () => {
  activityFormDialogData.value = {
    activeFloor: props.activeFloor,
    mallId: props.mallId
  }
  type.value = 'add'
  activityFormDialogVisible.value = true
}
/** 修改按钮操作 */
const handleUpdate = (row) => {
  getActive(row.mallActiveId).then((response) => {
    const _data = response.data
    activityFormDialogData.value = {
      ..._data,
      activeJump: props.activeFloor === 6 ? 3 : _data.activeJump
    }
    type.value = 'edit'
    activityFormDialogVisible.value = true
  })
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delActive(row.mallActiveId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
  })
}

const getList = () => {
  loading.value = true
  listActive(Object.assign({ mallId: props.mallId }, pagination.value)).then((response) => {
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
