<template>
  <PageWrapLayout class="page-hide-expand-btn">
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #giftCardStatus="scope">
        <EnumTag :mapping="giftCardStatusOptionsMapping" name="giftCardStatus" :scope="scope" />
      </template>
      <template #cardType="scope">
        <EnumTag :mapping="cardTypeOptionsMapping" name="cardType" :scope="scope" />
      </template>
      <template #useStatus="scope">
        <EnumTag :mapping="useStatusOptionsMapping" name="useStatus" :scope="scope" />
      </template>

      <template #giftCardUrl="scope">
        <ImagePreviewDialog
          :isQr="true"
          :file="{
            fileUrl: scope.row.giftCardUrl,
            fileName: '查看二维码'
          }"
          :subtitle="scope.row.giftNo"
        />
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated, computed } from 'vue'
import { columns } from './constants'
import { onCommonExport } from '@/utils'
import {
  queryCoffeeGiftCardDataList,
  giftCardStatusOptionsMapping,
  cardTypeOptionsMapping,
  useStatusOptionsMapping
} from '@/apis/coffeemini/giftCard'
import { useRoute } from 'vue-router'

const route = useRoute()
defineOptions({
  name: 'GiftCardSearch'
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
}
const reset = (isNotNeedFetch) => {
  pagination = {
    pageNum: 1,
    pageSize: 10
  }
  if (!isNotNeedFetch) getList()
}

const exportLoading = ref(false)
const handleExport = () => {
  const queryParams = getFormParams()
  queryParams.boxTempId = pagination.boxTempId

  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams,
    url: '/admin/coffeeGift/giftCard/exportCoffeeGiftCardList',
    confirmTitle: '是否确认导出礼物卡列表数据?',
    downloadTitle: '礼物卡列表'
  })
}

const onSubmit = () => {
  getList()
}
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.boxTempId = route.query.boxTempId
  queryCoffeeGiftCardDataList(Object.assign({}, queryParams, pagination), cancleRef).then(
    (response) => {
      loading.value = false
      if (response.resCode === '200') {
        list.value = response.data?.list || []
        total.value = response.data?.totalCount || 0
      }
    }
  )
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
</script>
