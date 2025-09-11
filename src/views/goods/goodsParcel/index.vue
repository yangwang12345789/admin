<template>
  <PageWrapLayout>
    <TableWithSearchForm
      ref="tableRef"
      label-width="130px"
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="50px"
      @onChange="onChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
    >
      <template #btn>
        <el-button
          v-hasPermi="['goods:goodsParcel:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleUpdate('add')"
          >新增
        </el-button>
      </template>
      <template #goodsNo="scope">
        <span :class="scope?.row?.mallGoodsCount > 0 ? 'success' : ''">
          {{ scope?.row?.goodsNo }}
        </span>
      </template>
      <template #goodsName="scope">
        <div class="link" @click="handleUpdate('view', scope.row)">
          {{ scope.row.goodsName }}
        </div>
      </template>
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>
      <template #orderSplitType="scope">
        <EnumTag :mapping="orderSplitTypeOptionsMapping" name="orderSplitType" :scope="scope" />
      </template>

      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <div
              class="btn-link"
              v-hasPermi="['goods:goodsParcel:view']"
              @click="handleUpdate('view', scope.row)"
            >
              <el-icon><View /></el-icon> 查看
            </div>

            <div
              v-hasPermi="['goods:goodsParcel:edit']"
              class="btn-link"
              @click="handleUpdate('edit', scope.row)"
            >
              <el-icon><edit /></el-icon> 编辑
            </div>
            <div
              v-hasPermi="['goods:goodsParcel:mall']"
              class="btn-link"
              @click="handleMallGoods(scope.row)"
            >
              <el-icon><shopping-cart /></el-icon> 商城情况
            </div>
            <div
              class="btn-link danger"
              @click="handleDelete(scope.row, scope.$index)"
              v-hasPermi="['goods:goodsParcel:remove']"
            >
              <el-icon><delete /></el-icon> 删除
            </div>
          </template>
        </el-dropdown></template
      >
    </TableWithSearchForm>
    <template v-if="detailDrawerVisible">
      <detailDrawer v-model="detailDrawerVisible" :data="detailDrawerData" @onRefresh="getList" />
    </template>
    <template v-if="mallGoodsDrawerVisible">
      <mallGoodsDrawer v-model="mallGoodsDrawerVisible" :data="mallGoodsDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, onBeforeMount } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { columns } from './constants'
import { listGoodsParcel, delGoodsMerge, updateGoodsGroupCheck } from '@/apis/goods/goodsParcel'
import { orderSplitTypeOptionsMapping } from '@/apis/goods/goods'
import { getFirstList } from '@/apis/common'
import { capitalizeFirstLetter } from '@/utils'
import detailDrawer from '@views/goods/goodsParcel/detailDrawer.vue'
import mallGoodsDrawer from '@views/goods/goods/mallGoodsDrawer.vue'

defineOptions({
  name: 'GoodsParcelList'
})

const tableRef = ref()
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}

const detailDrawerVisible = ref(false)
const detailDrawerData = ref()
const showDetailDrawer = (type, row) => {
  detailDrawerData.value = {
    ...row,
    type
  }
  detailDrawerVisible.value = true
}
/** 修改按钮操作 */
const handleUpdate = (type, row) => {
  if (type === 'edit') {
    updateGoodsGroupCheck({ goodsId: row.goodsId }).then((response) => {
      if (response.resCode === '200') {
        showDetailDrawer(type, row)
      }
    })
  } else {
    showDetailDrawer(type, row)
  }
}
/** 商城情况按钮操作 */
const mallGoodsDrawerVisible = ref(false)
const mallGoodsDrawerData = ref()
const handleMallGoods = (row) => {
  mallGoodsDrawerData.value = {
    ...row,
    oStatus: 1,
    goodsType: 2
  }
  mallGoodsDrawerVisible.value = true
}

/** 删除按钮操作 */
const handleDelete = (row) => {
  ElMessageBox.confirm('是否确认删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delGoodsMerge(row.goodsId).then((response) => {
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
  let queryParams = getFormParams()

  listGoodsParcel(Object.assign({}, queryParams, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}
const getFirstListData = () => {
  getFirstList({
    type: 1
  }).then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'cidOne')
    baseColumns[_index].options = response.data.categoryList.map((item) => ({
      label: item.cidName,
      value: item.cid
    }))
  })
}

const getSecondListData = (value) => {
  const _index = baseColumns.findIndex((item) => item.name === 'cidTwo')
  if (!value) {
    baseColumns[_index].options = []
    baseColumns[_index].value = undefined
    return
  }
  getFirstList({
    type: 2,
    parentId: value
  }).then((response) => {
    baseColumns[_index].options = [{ label: '全部', value: '' }].concat(
      response.data.categoryList.map((item) => ({
        label: item.cidName,
        value: item.cid
      }))
    )
  })
}

const onChange = (name, v) => {
  if (name === 'cidOne') {
    getSecondListData(v || '')
  }
}
const getFormParams = () => {
  let searchParams = {}
  for (let item of baseColumns) {
    if (item.search) {
      if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startCreateTime = item?.value[0]
        searchParams.endCreateTime = item?.value[1]
        delete searchParams.createTime
      } else if (
        ['goodsSellPrice'].includes(item.name) &&
        (item?.value?.[0] >= 0 || item?.value?.[1] >= 0)
      ) {
        searchParams[`min${capitalizeFirstLetter(item.name)}`] = item?.value[0]
        searchParams[`max${capitalizeFirstLetter(item.name)}`] = item?.value[1]
        delete searchParams[item.name]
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

onBeforeMount(() => {
  getFirstListData()
})
onActivated(() => {
  getList()
})
console.log('>>> baseColumns', baseColumns)
</script>

<style scoped lang="scss">
.ell {
  width: 190px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
</style>
