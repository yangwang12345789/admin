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
          v-hasPermi="['goods:cardTemp:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          size="small"
          @click="onAdd"
          >新增</el-button
        >
      </template>
      <template #brandImg="scope">
        <img :src="scope.row.brandImg" style="width: 60px; height: 60px" />
      </template>
      <template #cardType="scope">
        <EnumTag :mapping="cardTypeOptionsMapping" name="cardType" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            link
            v-hasPermi="['goods:brand:view']"
            type="primary"
            icon="view"
            size="small"
            @click="handleView(scope.row)"
            >查看</el-button
          >
          <el-button
            type="primary"
            v-hasPermi="['goods:brand:edit']"
            link
            icon="edit"
            size="small"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            type="danger"
            v-hasPermi="['goods:brand:delete']"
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
      <cardTempDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
    <template v-if="cardDrawerVisible">
      <cardDrawer v-model="cardDrawerVisible" :data="cardDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  listCardTemp,
  getCardTemp,
  delCardTemp,
  cardTypeOptionsMapping
} from '@/apis/goods/cardTemp'
import cardTempDetailDialog from '@views/goods/cardTemp/cardTempDetailDialog.vue'
import cardDrawer from '@views/goods/cardTemp/cardDrawer.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
defineOptions({
  name: 'CardTemp'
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

const cardDrawerVisible = ref(false)
const cardDrawerData = ref()
const handleView = (row) => {
  cardDrawerData.value = row
  cardDrawerVisible.value = true
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listCardTemp(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getCardTemp(row.cardTempId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除名称为"' + row.cardName + '"的数据?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delCardTemp(row.cardTempId).then((response) => {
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
