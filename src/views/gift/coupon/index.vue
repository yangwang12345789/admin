<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="4"
      ref="tableRef"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['gift:coupon:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          >新增</el-button
        >
      </template>
      <template #mallType="scope">
        <EnumTag :mapping="mallTypeOptionsMapping" name="mallType" :scope="scope" />
      </template>
      <template #projectNoStr="scope">
        <span
          v-if="scope.row.projectNoStr"
          class="link"
          @click="handleProjectNo(scope.row.projectNoStr)"
        >
          {{ scope.row.projectNoStr }}
        </span>
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['gift:coupon:edit']"
            size="small"
            link
            type="primary"
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            v-show="[1, 2, 5, 6].includes(scope.row.mallType)"
            v-hasPermi="['gift:coupon:activity']"
            size="small"
            link
            type="primary"
            icon="setting"
            @click="handleActive(scope.row)"
            >活动配置</el-button
          >
          <el-button
            v-hasPermi="['gift:coupon:config']"
            size="small"
            link
            type="primary"
            icon="paperclip"
            @click="handleConfig(scope.row)"
            >商品配置</el-button
          >
          <el-button
            v-show="scope.row.mallType !== 7"
            v-hasPermi="['gift:coupon:viewGift']"
            size="small"
            link
            type="primary"
            icon="view"
            @click="handleView(scope.row)"
            >查看礼券</el-button
          >
          <el-button
            v-hasPermi="['gift:coupon:remove']"
            link
            size="small"
            type="danger"
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <couponDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        @onRefresh="onRefresh"
        :type="type"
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

    <template v-if="giftDrawerVisible">
      <giftDrawer v-model="giftDrawerVisible" :data="giftDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, watchEffect } from 'vue'
import { columns } from './constants'
import { listMall, getMall, delMall, mallTypeOptionsMapping } from '@/apis/gift/coupon'
import { ElMessage, ElMessageBox } from 'element-plus'
import couponDetailDialog from '@views/gift/coupon/couponDetailDialog.vue'
import activityDrawer from '@views/gift/coupon/activityDrawer.vue'
import mallGoodsDrawer from '@views/gift/coupon/mallGoodsDrawer.vue'
import giftDrawer from '@views/gift/coupon/giftDrawer.vue'
import { useRoute } from 'vue-router'
const route = useRoute()
defineOptions({
  name: 'Coupon'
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
const tableRef = ref()
const onRefresh = () => {
  getList()
  tableRef.value?.clearSelection()
  selectTableRow.value = []
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  const index = baseColumns.findIndex((item) => item.name === 'mallName' && item.search === true)
  if (index > -1) baseColumns[index].value = undefined

  if (!isNotNeedFetch) getList()
}
const dialogData = ref()
const dialogVisible = ref(false)
const type = ref()
const onAdd = () => {
  dialogData.value = {}
  type.value = 'add'
  dialogVisible.value = true
}

const onEdit = (row) => {
  getMall(row.mallId).then((response) => {
    dialogData.value = response.data
    type.value = 'edit'
    dialogVisible.value = true
  })
}
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
    draggable: true
  }).then(function () {
    delMall(row.mallId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}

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

// 查看礼券
const giftDrawerVisible = ref(false)
const giftDrawerData = ref()
const handleView = (row) => {
  giftDrawerData.value = row
  giftDrawerVisible.value = true
}

const handleProjectNo = (val) => {
  ElMessageBox.alert(val, '项目编号', {
    confirmButtonText: '确定',
    customClass: 'message-alert'
  })
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.boxTempId = route.query.boxTempId
  listMall(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
watchEffect(() => {
  const value = route.query.mallName
  if (value) {
    const index = baseColumns.findIndex((item) => item.name === 'mallName' && item.search === true)
    if (index > -1) baseColumns[index].value = value
  }
})
onActivated(() => {
  getList()
})
</script>
<style lang="scss" scoped>
.ell {
  width: 170px;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  cursor: pointer;
  color: #4d88fe;
}
.info {
  font-size: 16px;
  line-height: 28px;
  white-space: pre-line;
}
</style>
