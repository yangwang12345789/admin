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
      rowKey="miniGiftGoodsId"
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
          v-hasPermi="['applets:giftGoods:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
          >新增</el-button
        >
        <el-button
          v-hasPermi="['applets:giftGoods:delBatch']"
          type="danger"
          icon="delete"
          size="small"
          :disabled="!multiple"
          @click="handleDelete"
          >移除</el-button
        >
        <el-button
          v-hasPermi="['applets:giftGoods:banner']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleGiftImgConfig()"
          >默认图配置</el-button
        >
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
      <template #goodsStatus="scope">
        <EnumTag :mapping="appletGoodsStatusOptionsMapping" name="goodsStatus" :scope="scope" />
        <div
          v-show="scope.row && scope.row.operateRemark"
          class="link"
          @click="onViewReason(scope.row.operateRemark)"
        >
          查看原因
        </div>
      </template>
      <template #mallGoodsStatus="scope">
        <EnumTag :mapping="mallGoodsStatusOptionsMapping" name="mallGoodsStatus" :scope="scope" />
      </template>

      <template #operation="scope">
        <el-button
          v-hasPermi="['applets:giftGoods:edit']"
          plain
          size="small"
          type="primary"
          icon="edit"
          @click="handleUpdate(scope.row)"
          >修改场景</el-button
        >
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <sceneFormDialog
        v-model="dialogVisible"
        :data="dialogData"
        :giftSceneIdOptions="giftSceneIdOptions"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="giftBannerListTableDialogVisible">
      <giftBannerListTableDialog v-model="giftBannerListTableDialogVisible" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, computed, onActivated } from 'vue'
import { columns } from './constants'
import useCommonMixins from '@/hooks/useCommonMixins'
import { capitalizeFirstLetter } from '@/utils'
const { numberFn } = useCommonMixins()
import {
  listMallGiftGoods,
  updateGiftGoodsSort,
  getMallGiftGoodsInfo,
  updateGiftGoodsScene,
  giftImgList,
  getMallGiftImg,
  updateMallGiftImg,
  deleteGiftGoods,
  appletGoodsStatusOptionsMapping
} from '@/apis/applets/goods'
import sceneFormDialog from '@views/applets/giftGoods/sceneFormDialog.vue'
import giftBannerListTableDialog from '@views/applets/giftGoods/giftBannerListTableDialog.vue'
import { getLabelList, getGiftSceneList } from '@/apis/applets/label'
import { mallGoodsStatusOptionsMapping } from '@/apis/gift/coupon'
import { getFirstList, getChildrenList } from '@/apis/applets/category'
import { useRoute, useRouter } from 'vue-router'
import { ElMessageBox, ElMessage } from 'element-plus'
const router = useRouter()
const route = useRoute()
defineOptions({
  name: 'AppletsGiftGoods'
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
  if (!isNotNeedFetch) onRefresh()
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
    miniGiftGoodsId: row.miniGiftGoodsId,
    sort: row.sort
  }
  updateGiftGoodsSort(data).then((response) => {
    if (response.resCode !== '200') return
    ElMessage.success('修改成功')
    onRefresh()
  })
}

/** 新增按钮操作 */
const handleAdd = () => {
  router.push({ path: '/applets/mallGiftGoods' })
}
/** 修改按钮操作 */
const dialogData = ref()
const dialogVisible = ref(false)
const handleUpdate = (row) => {
  getMallGiftGoodsInfo(row.miniGiftGoodsId).then((response) => {
    dialogData.value = {
      miniGiftGoodsId: response.data.miniGiftGoodsId,
      giftSceneIds: response.data.giftSceneIds.split(',').map((item) => Number(item))
    }
    dialogVisible.value = true
  })
}

/** 删除按钮操作 */
const handleDelete = () => {
  const goodsIds = selectTableRow.value.map((item) => item.miniGiftGoodsId)
  ElMessageBox.confirm('是否确认批量删除?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    deleteGiftGoods(goodsIds).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('删除成功')
      }
    })
  })
}
/** 默认图配置按钮操作 */
const giftBannerListTableDialogVisible = ref(false)
const handleGiftImgConfig = () => {
  giftBannerListTableDialogVisible.value = true
}
const onSubmit = () => {
  onRefresh()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()

  listMallGiftGoods(Object.assign({}, queryParams, pagination)).then((response) => {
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
      } else if (
        ['grossMargin', 'oneCostPrice', 'mallGoodsPrice'].includes(item.name) &&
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
    const _index = baseColumns.findIndex((item) => item.name === 'miniOneCid')
    baseColumns[_index].options = response.data.map((item) => ({
      label: item.name,
      value: item.miniCid
    }))
  })
}

const getSecondListData = (value) => {
  const _index = baseColumns.findIndex((item) => item.name === 'miniTwoCid')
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
/** 查询筛选标签列表 */
const getLabelListData = () => {
  getLabelList().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'labelId')
    baseColumns[_index].options = response.data.map((item) => ({
      label: item.labelName,
      value: item.labelId
    }))
  })
}
/** 查询场景列表 */
const giftSceneIdOptions = ref([])
const getGiftSceneListData = () => {
  getGiftSceneList().then((response) => {
    const _index = baseColumns.findIndex((item) => item.name === 'giftSceneId')
    const _options = response.data.map((item) => ({
      label: item.giftSceneName,
      value: item.giftSceneId
    }))
    baseColumns[_index].options = _options
    giftSceneIdOptions.value = _options
  })
}

const onChange = (name, v) => {
  if (name === 'miniOneCid') {
    getSecondListData(v || '')
  }
}
onMounted(() => {
  getFirstListData()
  getLabelListData()
  getGiftSceneListData()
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
