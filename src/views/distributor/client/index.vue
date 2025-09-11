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
      @onSelectAutoList="onSelectAutoList"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['distributor:client:add']"
          size="small"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          >新增</el-button
        >
      </template>

      <template #channelStatus="scope">
        <EnumTag :mapping="channelStatusOptionsMapping" name="channelStatus" :scope="scope" />
      </template>

      <template #channelUrl="scope">
        <div v-if="scope.row && scope.row.channelUrl !== null">
          <LinkCopy :link="scope.row.channelUrl" />
        </div>
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['distributor:client:view']"
            size="small"
            type="primary"
            link
            icon="view"
            @click="onEdit(scope.row, 'view')"
            >查看</el-button
          >
          <el-button
            v-hasPermi="['distributor:client:edit']"
            size="small"
            type="primary"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >编辑</el-button
          >
          <el-button
            v-hasPermi="['distributor:client:activeConfig']"
            size="small"
            link
            type="primary"
            icon="setting"
            @click="handleActive(scope.row)"
            >活动配置</el-button
          >
          <el-button
            v-hasPermi="['distributor:client:goodsConfig']"
            size="small"
            link
            type="primary"
            icon="paperclip"
            @click="handleConfig(scope.row)"
            >商品配置</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <distributorClientDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
    <template v-if="activityDrawerVisible">
      <activityDrawer
        v-model="activityDrawerVisible"
        :data="activityDrawerData"
        @onRefresh="getList"
      />
    </template>

    <template v-if="mallGoodsDrawerVisible">
      <mallGoodsDrawer
        v-model="mallGoodsDrawerVisible"
        :data="mallGoodsDrawerData"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { queryChannelList, queryDistributorById } from '@/apis/distributor/client'
import { channelStatusOptionsMapping } from '@/apis/distributor/client'
import distributorClientDetailDialog from '@views/distributor/client/distributorClientDetailDialog.vue'
import activityDrawer from '@views/distributor/client/active/activityDrawer.vue'
import mallGoodsDrawer from '@views/distributor/client/active/mallGoodsDrawer.vue'
import LinkCopy from '@/components/LinkCopy/index.vue'

defineOptions({
  name: 'DistributorClient'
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
const onSelectAutoList = (name, v, type) => {
  if (name === 'salesName') {
    if (type === 'select') {
      pagination.salesId = v
    } else {
      pagination.salesId = undefined
    }
  }
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10,
    salesId: undefined
  }
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  queryChannelList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}

const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row, _type) => {
  if (row) {
    queryDistributorById(row.channelId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = _type
        dialogVisible.value = true
      }
    })
  }
}
/** 活动配置 */
const activityDrawerVisible = ref(false)
const activityDrawerData = ref()
const handleActive = (row) => {
  activityDrawerData.value = row
  activityDrawerVisible.value = true
}

/** 商品配置 */
const mallGoodsDrawerVisible = ref(false)
const mallGoodsDrawerData = ref()
const handleConfig = (row) => {
  mallGoodsDrawerData.value = row
  mallGoodsDrawerVisible.value = true
}
onActivated(() => {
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
