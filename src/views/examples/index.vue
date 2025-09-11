<template>
  <div class="container">
    <!-- 自定义全选按钮 -->
    <el-checkbox v-model="isAllSelected" :indeterminate="isIndeterminate" @change="toggleSelectAll">
      全选
    </el-checkbox>

    <!-- 数据表格 -->
    <el-table
      ref="tableRef"
      :data="currentPageData"
      row-key="id"
      border
      style="width: 100%"
      @select="handleSelect"
      @select-all="handleSelectAll"
    >
      <!-- 多选列 -->
      <el-table-column type="selection" :reserve-selection="true" width="55" />

      <!-- 业务列 -->
      <el-table-column prop="id" label="ID" width="80" />
      <el-table-column prop="name" label="名称" width="120" />
      <el-table-column prop="status" label="状态" width="100">
        <template #default="scope">
          <el-tag :type="scope.row.status ? 'success' : 'danger'">
            {{ scope.row.status ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>

    <!-- 分页控件 -->
    <el-pagination
      class="pagination"
      v-model:current-page="currentPage"
      v-model:page-size="pageSize"
      :total="total"
      :page-sizes="[5, 10, 20]"
      layout="total, sizes, prev, pager, next, jumper"
      @size-change="loadPageData"
      @current-change="loadPageData"
    />
  </div>
  <el-button @click="onSubmit">获取所有id</el-button>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
// 模拟后端接口请求（实际项目中替换为真实API）
import { mockGetAllIds, mockGetPageData } from './mock'

// ---------------------- 响应式数据 ----------------------
const tableRef = ref(null) // Table组件引用
const currentPageData = ref([]) // 当前页数据
const allIds = ref([]) // 后端返回的所有数据ID集合
const selectedIds = ref(new Set()) // 当前选中ID集合（使用Set去重）
const currentPage = ref(1) // 当前页码
const pageSize = ref(5) // 每页显示数量
const total = ref(0) // 总数据量

// ---------------------- 计算属性 ----------------------
// 全选状态：selectedIds包含所有allIds时为true
const isAllSelected = computed(() => {
  return allIds.value.length > 0 && selectedIds.value.size === allIds.value.length
})

// 半选状态：当前页部分选中时为true
const isIndeterminate = computed(() => {
  const currentSelected = currentPageData.value.filter((row) =>
    selectedIds.value.has(row.id)
  ).length
  return currentSelected > 0 && currentSelected < currentPageData.value.length
})

// ---------------------- 生命周期 ----------------------
onMounted(() => {
  // 初始化加载：先获取所有ID，再加载第一页数据
  initData()
})

// ---------------------- 核心方法 ----------------------
// 初始化数据（模拟获取所有ID和第一页数据）
const initData = async () => {
  // 1. 获取后端所有数据ID（实际可能通过单独接口获取）
  allIds.value = await mockGetAllIds()

  // 2. 加载第一页数据
  loadPageData()
}

// 加载分页数据（带分页参数）
const loadPageData = async () => {
  // 1. 获取当前页数据（模拟后端分页接口）
  const res = await mockGetPageData({
    page: currentPage.value,
    size: pageSize.value
  })

  // 2. 更新当前页数据和总条数
  currentPageData.value = res.data
  total.value = res.total

  // 3. 关键：下一帧同步Table选中状态（确保DOM更新后执行）
  nextTick(() => {
    currentPageData.value.forEach((row) => {
      // 根据selectedIds设置当前行是否选中
      tableRef.value?.toggleRowSelection(row, selectedIds.value.has(row.id))
    })
  })
}

// 单行选中/取消选中事件处理
const handleSelect = (selection, row) => {
  if (selectedIds.value.has(row.id)) {
    selectedIds.value.delete(row.id) // 取消选中时移除
  } else {
    selectedIds.value.add(row.id) // 选中时添加
  }
}

// 当前页全选/取消全选事件处理（Table内置全选按钮触发）
const handleSelectAll = (selection) => {
  const currentPageIds = currentPageData.value.map((row) => row.id)

  if (selection.length === currentPageIds.length) {
    // 全选当前页：将当前页所有ID添加到selectedIds
    currentPageIds.forEach((id) => selectedIds.value.add(id))
  } else {
    // 取消全选当前页：移除当前页所有ID
    currentPageIds.forEach((id) => selectedIds.value.delete(id))
  }
}

// 自定义全选按钮点击事件处理
const toggleSelectAll = () => {
  if (isAllSelected.value) {
    // 取消全选：清空所有选中ID
    selectedIds.value.clear()
  } else {
    // 全选：将所有后端ID添加到选中集合
    allIds.value.forEach((id) => selectedIds.value.add(id))
  }

  // 关键：同步当前页的选中状态（必须等待DOM更新）
  nextTick(() => {
    currentPageData.value.forEach((row) => {
      tableRef.value?.toggleRowSelection(row, isAllSelected.value)
    })
  })
}

const onSubmit = () => {
  console.log('>>> selectedIds', selectedIds.value)
}
</script>

<style scoped>
.container {
  padding: 20px;
}
.pagination {
  margin-top: 20px;
  justify-content: flex-end;
}
.el-button.indeterminate {
  /* 可选：半选状态按钮样式 */
  opacity: 0.7;
}
</style>
