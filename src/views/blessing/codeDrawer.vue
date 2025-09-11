<template>
  <el-drawer
    :key="drawerKey"
    direction="rtl"
    :model-value="modelValue"
    size="85%"
    :close-on-click-modal="true"
    :destroy-on-close="true"
    append-to-body
    @close="close"
    modal-class="my-drawer"
  >
    <template #header>
      <div>
        <span class="title">模版列表</span>
        <span>{{ data.tplName }}</span>
      </div>
    </template>
    <template #default>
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
          <template #useStatus="scope">
            <EnumTag :mapping="useStatusOptionsMapping" name="useStatus" :scope="scope" />
          </template>
          <template #qrStatus="scope">
            <EnumTag :mapping="qrStatusOptionsMapping" name="qrStatus" :scope="scope" />
          </template>

          <template #qrCodeUrl="scope">
            <ImagePreviewDialog
              v-if="scope.row && scope.row.blessCodeUrl"
              :isQr="true"
              :file="{
                fileUrl: scope.row.blessCodeUrl,
                fileName: '查看二维码'
              }"
              :subtitle="scope.row.qrId"
            />
          </template>
          <template #operation="scope">
            <div class="flex">
              <el-button
                v-hasPermi="['blessing:code:active']"
                size="small"
                link
                type="primary"
                icon="folder-checked"
                @click="handleActiveCard(scope.row)"
                >激活</el-button
              >
              <el-button
                v-hasPermi="['blessing:code:disActive']"
                size="small"
                link
                type="primary"
                icon="folder-delete"
                @click="handleDisActiveCard(scope.row)"
                >关闭</el-button
              >
            </div>
          </template>
        </TableWithSearchForm>
      </PageWrapLayout>
    </template>
    <template #footer>
      <div style="flex: auto; text-align: center">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-drawer>
</template>
<script setup>
import { ref, reactive, onActivated, onBeforeMount } from 'vue'
const drawerKey = ref(Date.now())
import { columns } from './codeConstants'
import {
  listBlessingCode,
  blessingCodeActive,
  blessingCodeDisActive,
  qrStatusOptionsMapping,
  useStatusOptionsMapping
} from '@/apis/blessing/blessing'
import { ElMessage, ElMessageBox } from 'element-plus'
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])

const close = () => {
  emit('update:modelValue', false)
}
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
  if (!isNotNeedFetch) getList()
}

const handleActiveCard = (row) => {
  let data = {
    qrId: row.qrId
  }
  ElMessageBox.confirm('是否确认激活此祝福码?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    blessingCodeActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
      }
    })
  })
}
/** 关闭礼券按钮操作 */
const handleDisActiveCard = (row) => {
  let data = {
    qrId: row.qrId
  }
  ElMessageBox.confirm('是否确认关闭此祝福码?', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    blessingCodeDisActive(data).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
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
  queryParams.tplId = props.data.tplId
  listBlessingCode(Object.assign({}, queryParams, pagination)).then((response) => {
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
      searchParams[item.name] = item?.value
    }
  }
  return searchParams
}

onBeforeMount(() => {
  getList()
})
</script>
