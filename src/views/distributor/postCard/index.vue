<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :searchFormRules="searchFormRules"
      :data="list"
      :total="total"
      :hasExpand="true"
      :showRow="1"
      :showExpand="false"
      :pagination="pagination"
      searchPaddingLeft="24px"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['distributor:postCard:add']"
          size="small"
          class="filter-item"
          type="primary"
          icon="plus"
          @click="onEdit('add')"
          >新增</el-button
        >
      </template>

      <template #posterUrl="scope">
        <el-image
          style="width: 60px; height: 60px"
          :src="scope.row.posterUrl"
          :preview-src-list="[scope.row.posterUrl]"
          :z-index="10000"
          :preview-teleported="true"
        >
        </el-image>
      </template>
      <template #qrCodeUrl="scope">
        <div v-if="scope.row && scope.row.qrCodeUrl !== null">
          <LinkCopy :link="scope.row.qrCodeUrl" />
        </div>
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['distributor:postCard:view']"
            size="small"
            type="primary"
            link
            icon="edit"
            @click="onEdit('view', scope.row)"
            >查看</el-button
          >
          <el-button
            v-hasPermi="['distributor:postCard:edit']"
            size="small"
            type="primary"
            link
            icon="edit"
            @click="onEdit('edit', scope.row)"
            >编辑</el-button
          >
          <el-button
            v-hasPermi="['distributor:postCard:download']"
            size="small"
            type="primary"
            link
            icon="download"
            @click="handleDownload(scope.row)"
            >下载海报</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <distributorPostCardDetailDrawer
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
import { queryPosterList, queryPosterInfo } from '@/apis/distributor/postCard'
import distributorPostCardDetailDrawer from '@views/distributor/postCard/distributorPostCardDetailDrawer.vue'
import LinkCopy from '@/components/LinkCopy/index.vue'
import { convertToHttps } from '@/utils'

defineOptions({
  name: 'PostCard'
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

const qrcodeTemplate = ref()
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  queryPosterList(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.page?.list || []
      total.value = response.data?.page?.totalCount || 0
      qrcodeTemplate.value = response.data.qrCodeUrl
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

const onEdit = (_type, row) => {
  type.value = _type

  if (_type === 'add') {
    dialogData.value = {
      qrcodeTemplate: qrcodeTemplate.value
    }
    dialogVisible.value = true
  } else {
    queryPosterInfo(row.posterId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = {
          ...response.data,
          qrcodeTemplate: qrcodeTemplate.value
        }
        dialogVisible.value = true
      }
    })
  }
}

const handleDownload = (row) => {
  const a = document.createElement('a')
  a.href = convertToHttps(row.posterUrl)
  console.log('>>> a.href', a.href)
  a.target = '_blank'
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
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
