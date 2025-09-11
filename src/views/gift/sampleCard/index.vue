<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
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
          v-hasPermi="['gift:sampleCard:add']"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onAdd"
          >新增</el-button
        >
      </template>
      <template #boxStatus="scope">
        <EnumTag :mapping="boxStatusOptionsMapping" name="boxStatus" :scope="scope" />
      </template>
      <template #boxTitle="scope">
        <span v-if="scope.row && scope.row.boxTitle">{{ scope.row.boxTitle }}</span>
        <span v-else>礼物盒子</span>
      </template>

      <template #boxUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.boxUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.boxId"
        />
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <giftCardDetailDialog
        ref="giftCardDetailDialogRef"
        v-model="dialogVisible"
        :data="dialogData"
        type="sampleCard"
        @onSubmit="onSubmitDetail"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { capitalizeFirstLetter } from '@/utils'
import { boxStatusOptionsMapping } from '@/apis/gift/giftCard'
import { listGiftCardSample, addGiftCardSample } from '@/apis/gift/sampleCard'
import giftCardDetailDialog from '@views/gift/giftCard/giftCardDetailDialog.vue'
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import { outputDateAppendHSM } from '@/utils'
const route = useRoute()
defineOptions({
  name: 'SampleCard'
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
const giftCardDetailDialogRef = ref()
const onSubmitDetail = (formData) => {
  const limitTime = outputDateAppendHSM(formData.limitTime)
  addGiftCardSample({
    ...formData,
    limitTime
  }).then((response) => {
    giftCardDetailDialogRef.value?.setLoading(false)
    if (response.resCode == '200') {
      giftCardDetailDialogRef.value?.close()
      ElMessage.success('新增成功')
      onRefresh()
    }
  })
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}
const dialogData = ref()
const dialogVisible = ref(false)
const onAdd = () => {
  dialogData.value = {}
  dialogVisible.value = true
}
const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.boxTempId = route.query.boxTempId
  listGiftCardSample(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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
        ['boxId'].includes(item.name) &&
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

onActivated(() => {
  getList()
})
</script>
