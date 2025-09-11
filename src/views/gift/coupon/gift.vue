<template>
  <TableWithSearchForm
    :loading="loading"
    :columns="baseColumns"
    :searchFormRules="searchFormRules"
    :data="list"
    :total="total"
    :pagination="pagination"
    :searchSpan="2"
    ref="tableRef"
    searchPaddingLeft="24px"
    @size-change="onSizeChange"
    @page-change="onPageChange"
    @reset="reset"
    @on-submit="onSubmit"
    label-width="80px"
  >
    <template #mallType="scope">
      <EnumTag :mapping="mallTypeOptionsMapping" name="mallType" :scope="scope" />
    </template>
    <template #boxType="scope">
      <EnumTag :mapping="boxTypeOptionsMapping" name="boxType" :scope="scope" />
    </template>
    <template #overdueMallStatus="scope">
      <EnumTag :mapping="activeStatusOptionsMapping" name="overdueMallStatus" :scope="scope" />
    </template>
  </TableWithSearchForm>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './giftConstants'
import {
  listCardTemp,
  activeStatusOptionsMapping,
  mallTypeOptionsMapping
} from '@/apis/gift/coupon'
import { boxTypeOptionsMapping } from '@/apis/gift/giftCard'

const props = defineProps({
  mallId: {
    type: Number
  }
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

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const tableRef = ref()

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
  queryParams.mallId = props.mallId
  listCardTemp(Object.assign({}, queryParams, pagination)).then((response) => {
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

onBeforeMount(() => {
  getList()
})
</script>
