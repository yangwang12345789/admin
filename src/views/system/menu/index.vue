<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :tableAttr="tableAttr"
      :hasPagination="false"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sys:menu:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
      </template>
      <template #name="scope">
        <span>{{ scope.row.title }}</span>
      </template>
      <template #icon="scope">
        <svg-icon v-if="scope.row.icon" :icon-class="scope.row.icon" />
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sys:menu:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sys:menu:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <menuDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        :treeData="list"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted } from 'vue'
import { columns } from './constants'
import { listMenu, getMenu, delMenu } from '@/apis/system/menu'
import menuDetailDialog from '@views/system/menu/menuDetailDialog.vue'
import { handleTree } from '@/utils'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'Menu'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

const tableAttr = {
  'row-key': 'menuId',
  'tree-props': { children: 'children', hasChildren: 'hasChildren' }
}

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {
    meta: {},
    type: 0
  }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getMenu(row.menuId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = {
          ...response.data,
          hidden: response.data.hidden ? 1 : 0
        }
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delMenu(row.menuId).then((response) => {
      if (response.resCode === '200') {
        getList()

        ElMessage.success('删除成功')
      }
    })
  })
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  listMenu().then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = handleTree(response.data, 'menuId')
      total.value = response.data?.totalCount || 0
    }
  })
}

onMounted(() => {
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
