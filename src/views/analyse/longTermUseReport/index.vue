<template>
  <PageWrapLayout>
    <TabTable
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      :tabsOptions="longTermUseReportOptions"
      :tabActiveName="tabActiveName"
      :searchSpan="4"
      @tabClick="onTabClick"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #operation="scope">
        <div class="flex">
          <el-button
            v-hasPermi="['goods:goods:mall']"
            link
            size="small"
            type="primary"
            @click="handleMallGoods(scope.row)"
            >查看商城情况</el-button
          >
          <el-button
            v-show="tabActiveName === '1'"
            v-hasPermi="['goods:goods:package']"
            link
            size="small"
            type="primary"
            @click="handleGoodsPackage(scope.row)"
            >查看套餐情况</el-button
          >
        </div>
      </template>
    </TabTable>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { longTermUseReportOptionsMapping, longTermUseReportOptions } from '@/apis/analyse/index'
import { useRouter } from 'vue-router'
const router = useRouter()

defineOptions({
  name: 'GoodsDataReport'
})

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
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    mallSource: pagination.mallSource
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}

const tabActiveName = ref('1')
const cancleRef = ref({})
const onTabClick = (tab) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  tabActiveName.value = tab.paneName
  if (typeof cancleRef.value.cancel === 'function') {
    cancleRef.value.cancel()
  }
  getList()
}

/** 商城情况按钮操作 */
const handleMallGoods = (row) => {
  if (tabActiveName.value === '2') {
    router.push({
      path: '/goods/mallGoods',
      query: { mergeGoodsId: row.mergeGoodsId, name: row.goodsName, oStatus: 1 }
    })
    return
  }
  router.push({
    path: '/goods/mallGoods',
    query: {
      goodsId: row.goodsId,
      name: row.goodsName,
      oStatus: row.operateDataStatus
    }
  })
}
/** 套餐情况按钮操作 */
const handleGoodsPackage = (row) => {
  router.push({
    path: '/goods/goodsPackage',
    query: {
      goodsId: row.goodsId,
      name: row.goodsName,
      oStatus: row.operateDataStatus
    }
  })
}
const tableRef = ref()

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

const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  const func = longTermUseReportOptionsMapping.get(tabActiveName.value).api
  func(Object.assign({}, pagination, queryParams), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
