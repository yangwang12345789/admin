<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :pagination="pagination"
      :searchSpan="2"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn> </template>
      <template #userType="scope">
        <EnumTag
          :mapping="coffeeUserTypeOptionsMapping"
          name="userType"
          :scope="scope"
          :isSpan="true"
        />
      </template>
      <template #birthday="scope">
        {{ getYearAndMonthAndDate(scope.row.birthday) }}
      </template>

      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            size="small"
            v-hasPermi="['coffeemini:user:view']"
            link
            type="primary"
            icon="view"
            @click="handleView(scope.row, 'view')"
            >查看</el-button
          >

          <el-button
            v-hasPermi="['coffeemini:user:auth']"
            size="small"
            link
            type="primary"
            icon="edit"
            @click="handleView(scope.row, 'auth')"
            >权限配置</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <userFormDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import { getYearAndMonthAndDate } from '@/utils'
import {
  queryMiniCoffeeUserList,
  queryMiniCoffeeUserInfo,
  coffeeUserTypeOptionsMapping
} from '@/apis/coffeemini/user'
import userFormDialog from '@views/coffeemini/user/userFormDialog.vue'

defineOptions({
  name: 'CoffeeminiUser'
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
  queryMiniCoffeeUserList(Object.assign({}, queryParams, pagination), cancleRef).then(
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
    if (item.name === 'createTime' && (item?.value?.[0] || item?.value?.[1])) {
      searchParams.startCreateTime = item?.value?.[0]
      searchParams.endCreateTime = item?.value?.[1]
      delete searchParams.createTime
    } else {
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}

const dialogVisible = ref(false)
let dialogData = ref()
const type = ref()

const handleView = (row, btnType) => {
  queryMiniCoffeeUserInfo(row.coffeeUserId).then((response) => {
    dialogData.value = response.data
    type.value = btnType
    dialogVisible.value = true
  })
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
