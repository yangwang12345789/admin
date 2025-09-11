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
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #center>
        <ul class="card_header_wrap">
          <li>
            <p>全部数量</p>
            <h1>{{ cardData.allNum }}</h1>
          </li>
          <li>
            <p>已激活且有余额数量</p>
            <h1>{{ cardData.balanceNum }}</h1>
          </li>
        </ul>
      </template>
    </TableWithSearchForm>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { listGiftCardData } from '@/apis/gift/cardData'

defineOptions({
  name: 'CardData'
})

const cardData = ref({})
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
  const queryParams = getFormParams()
  listGiftCardData(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      cardData.value = response?.data
      list.value = response.data?.page?.list || []
      total.value = response.data?.page?.totalCount || 0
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

onActivated(() => {
  getList()
})
</script>

<style lang="scss" scoped>
.card_header_wrap {
  padding: 30px 0;
  display: flex;
  text-align: center;
  background-color: #ffffff;
  border-radius: 4px;
  margin-top: 0;
  li {
    width: 50%;
    color: #333333;
    border-right: 1px solid #dadada;
    h1 {
      font-size: 36px;
      font-weight: bold;
      line-height: 36px;
      margin: 15px 0 0;
    }
    p {
      font-size: 16px;
      font-weight: 500;
      line-height: 16px;
      color: #999999;
      margin: 0;
    }
    &:last-child {
      border-right: 0;
    }
  }
}
</style>
