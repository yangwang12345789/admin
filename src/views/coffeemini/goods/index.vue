<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :hasExpand="true"
      ref="tableRef"
      searchPaddingLeft="50px"
      rowKey="mallGoodsId"
      @onChange="onChange"
      @selection-change="onSelectionChange"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="120px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['coffeemini:goods:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >新增商品
        </el-button>

        <el-button
          v-hasPermi="['coffeemini:goods:connect']"
          type="success"
          icon="top"
          size="small"
          :disabled="!multiple"
          @click="handleBatchConnect"
          >上架</el-button
        >

        <el-button
          v-hasPermi="['coffeemini:goods:disConnect']"
          type="warning"
          icon="bottom"
          size="small"
          :disabled="!multiple"
          @click="handleDisBatchConnect"
          >下架</el-button
        >

        <el-button
          v-hasPermi="['coffeemini:goods:delBatch']"
          type="danger"
          icon="delete"
          size="small"
          :disabled="!multiple"
          @click="handleDelete"
          >移除</el-button
        >

        <el-button
          v-hasPermi="['coffeemini:goods:active']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleActive"
          >活动配置
        </el-button>

        <el-button
          v-hasPermi="['coffeemini:goods:defautlImg']"
          type="primary"
          icon="upload"
          size="small"
          @click="handleSettingDefaultImg"
          >默认图配置
        </el-button>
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
      <template #categoryName="scope">
        <div v-if="scope.row">{{ scope.row.cidOneName }}/{{ scope.row.cidTwoName }}</div>
      </template>
      <template #goodsType="scope">
        <EnumTag :mapping="goodsTypeOptionsMapping" name="goodsType" :scope="scope" />
      </template>
      <template #goodsStatus="scope">
        <EnumTag :mapping="goodsStatusOptions2Mapping" name="goodsStatus" :scope="scope" />
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
        <div
          v-show="scope.row && scope.row.operateRemark"
          class="link"
          @click="onViewReason(scope.row.operateRemark)"
        >
          查看原因
        </div>
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['coffeemini:goods:viewGoods']"
            link
            size="small"
            type="primary"
            icon="edit"
            @click="handleUpdate(scope.row, 'view')"
            >查看商品</el-button
          >
          <el-button
            v-hasPermi="['coffeemini:goods:edit']"
            link
            size="small"
            type="primary"
            icon="edit"
            @click="handleUpdate(scope.row, 'edit')"
            >修改商品</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="mallGoodsDialogVisible">
      <MallGoodsDialog
        v-model="mallGoodsDialogVisible"
        :data="mallGoodsDialogData"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="detailDrawerVisible">
      <detailDrawer v-model="detailDrawerVisible" :data="detailDrawerData" @onRefresh="onRefresh" />
    </template>
    <template v-if="activityDrawerVisible">
      <activityDrawer v-model="activityDrawerVisible" />
    </template>
    <template v-if="defaultImgDrawerVisible">
      <defaultImgDrawer v-model="defaultImgDrawerVisible" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, computed, onActivated, onMounted } from 'vue'
import { columns } from './constants'
import { capitalizeFirstLetter } from '@/utils'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { goodsStatusOptions2Mapping } from '@/apis/goods/goods'
import {
  listMallGoods,
  updateMallGoodsSort,
  connectMallGoods,
  disConnectMallGoods,
  deleteMallGoods
} from '@/apis/coffeemini/goods'
import MallGoodsDialog from './mallGoodsDialog.vue'
import { mallGoodsStatusOptionsMapping, goodsTypeOptionsMapping } from '@/apis/gift/coupon'
import { getFirstList, getChildrenList } from '@/apis/coffeemini/category'
import { useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
import detailDrawer from '@views/coffeemini/goods/detailDrawer.vue'
import activityDrawer from '@views/coffeemini/active/activityDrawer.vue'
import defaultImgDrawer from '@views/coffeemini/goods/defaultImgDrawer.vue'

defineOptions({
  name: 'CoffeeminiGoods'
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
let selectTableRow = ref([])
const multiple = computed(() => !!selectTableRow.value.length)
const onSelectionChange = (val) => {
  selectTableRow.value = val
}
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
  selectTableRow.value = []
  if (!isNotNeedFetch) getList()
}
const onViewReason = (val) => {
  val = val.replace(/\n/g, '<br/>')
  ElMessageBox.alert(`<p>${val}</p>`, '驳回原因', {
    confirmButtonText: '确定',
    customClass: 'message-alert',
    dangerouslyUseHTMLString: true
  })
}

const sortLoseFcous = (index, row) => {
  const data = {
    mallGoodsId: row.mallGoodsId,
    sort: row.sort
  }
  updateMallGoodsSort(data).then((response) => {
    if (response.resCode !== '200') return
    ElMessage.success('修改成功')
    onRefresh()
  })
}

/** 新增按钮操作 */
const mallGoodsDialogVisible = ref(false)
const mallGoodsDialogData = ref()
const handleAdd = () => {
  mallGoodsDialogData.value = {}
  mallGoodsDialogVisible.value = true
}
// 活动配置
const activityDrawerVisible = ref(false)
const handleActive = () => {
  activityDrawerVisible.value = true
}

const defaultImgDrawerVisible = ref(false)
const handleSettingDefaultImg = () => {
  defaultImgDrawerVisible.value = true
}
/** 修改按钮操作 */
const detailDrawerVisible = ref(false)
const detailDrawerData = ref()
const handleUpdate = (row, type) => {
  detailDrawerData.value = {
    ...row,
    type
  }
  detailDrawerVisible.value = true
}

/** 批量上架商品按钮操作 */
const handleBatchConnect = () => {
  const goodsIds = selectTableRow.value.map((item) => item.mallGoodsId)
  ElMessageBox.confirm('是否确认批量上架商品?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    connectMallGoods(goodsIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('上架成功')
      }
    })
  })
}

/** 批量下架商品按钮操作 */
const handleDisBatchConnect = () => {
  ElMessageBox.prompt('', '商品下架原因', {
    confirmButtonText: '提交',
    cancelButtonText: '取消',
    inputPlaceholder: '请输入商品下架原因',
    inputType: 'textarea'
  }).then(({ value }) => {
    const data = {
      mallGoodsIdList: selectTableRow.value.map((item) => item.mallGoodsId),
      operateRemark: value
    }
    disConnectMallGoods(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('下架成功')
      }
    })
  })
}
/** 删除按钮操作 */
const handleDelete = () => {
  const goodsIds = selectTableRow.value.map((item) => item.mallGoodsId)
  ElMessageBox.confirm('是否确认批量删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteMallGoods(goodsIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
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
  let queryParams = getFormParams()

  listMallGoods(Object.assign({}, queryParams, pagination)).then((response) => {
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
      } else if (item.name === 'auditTime' && (item?.value?.[0] || item?.value?.[1])) {
        searchParams.startAuditTime = item?.value?.[0]
        searchParams.endAuditTime = item?.value?.[1]
        delete searchParams.auditTime
      } else if (
        ['goodsStock', 'mallGoodsPrice', 'grossMargin', 'oneCostPrice'].includes(item.name) &&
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
const getFirstListData = () => {
  getFirstList().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'cidOne')
    baseColumns[_index].options = response.data.map((item) => ({
      label: item.name,
      value: item.miniCid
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
  getChildrenList(value).then((response) => {
    baseColumns[_index].options = [{ label: '全部', value: '' }].concat(
      response.data.map((item) => ({
        label: item.name,
        value: item.miniCid
      }))
    )
  })
}

const onChange = (name, v) => {
  if (name === 'cidOne') {
    getSecondListData(v || '')
  }
}
onMounted(() => {
  getFirstListData()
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
