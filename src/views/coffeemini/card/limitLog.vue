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
      :searchSpan="4"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="80px"
    >
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onBeforeMount } from 'vue'
import { columns } from './limitLogConstants'
import { cardLimitLogList } from '@/apis/coffeemini/card'
import { useRouter } from 'vue-router'
defineOptions({
  name: 'CoffeeCardLimitLog'
})
const props = defineProps({
  cardTempId: {
    type: Number
  }
})
const router = useRouter()
const dialogVisible = ref(false)
const paramsInfo = ref()
const tableRef = ref()
const onParams = (data) => {
  paramsInfo.value = data
  dialogVisible.value = true
}
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
const initParams = {
  pageNum: 1,
  pageSize: 10
}
const initParamsRef = ref(initParams)
let pagination = ref(initParams)
const searchFormRules = reactive({})
const cancleRef = ref({})

const onSizeChange = (val) => {
  pagination.value.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.value.pageNum = val
  getList()
}

const reset = (isNotNeedFetch) => {
  pagination.value = initParamsRef.value
  if (!isNotNeedFetch) getList()
}

const onSubmit = () => {
  getList()
}

const goBack = () => {
  router.go(-1)
  reset()
}
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  const cardTempId = props.cardTempId
  queryParams.cardTempId = cardTempId
  cardLimitLogList(Object.assign({}, pagination.value, queryParams)).then((response) => {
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
