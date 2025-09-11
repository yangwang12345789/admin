<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :total="total"
      :pagination="pagination"
      searchPaddingLeft="24px"
      ref="tableRef"
      @size-change="onSizeChange"
      @page-change="onPageChange"
      label-width="100px"
    >
      <template #btn>
        <el-button
          size="small"
          v-hasPermi="['sms:companyUser:add']"
          type="primary"
          @click="onAdd"
          icon="Plus"
          >新增</el-button
        >
        <el-button
          v-hasPermi="['sms:companyUser:import']"
          type="success"
          icon="upload"
          size="small"
          @click="onImport"
          >导入</el-button
        >
      </template>
      <template #userType="scope">
        <EnumTag :mapping="userTypeOptionsMapping" name="userType" :scope="scope" />
      </template>
      <template #operation="scope">
        <div class="flex">
          <el-button
            size="small"
            type="primary"
            v-hasPermi="['sms:companyUser:edit']"
            link
            icon="edit"
            @click="onEdit(scope.row)"
            >修改</el-button
          >
          <el-button
            size="small"
            type="danger"
            v-hasPermi="['sms:companyUser:delete']"
            link
            icon="delete"
            @click="onDel(scope.row)"
            >删除</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <userDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
    <template v-if="importFileVisible">
      <importFile
        ref="importFileRef"
        v-model="importFileVisible"
        @onSubmit="submitFileForm"
        title="成员导入"
      >
        <template #download>
          <div class="link">
            <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
          </div>
        </template>
      </importFile>
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './userConstants'
import {
  listCompanyUser,
  getCompanyUser,
  delCompanyUser,
  importCompanyUser,
  userTypeOptionsMapping
} from '@/apis/sms/company'
import userDetailDialog from '@views/sms/company/userDetailDialog.vue'
import importFile from '@views/components/importFile.vue'
import { ElMessageBox, ElMessage } from 'element-plus'
import { useRoute } from 'vue-router'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
defineOptions({
  name: 'SmsUser'
})
const route = useRoute()
const loading = ref(true)
const total = ref(0)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])
let pagination = reactive({
  pageNum: 1,
  pageSize: 10
})

const onSizeChange = (val) => {
  pagination.pageSize = val
  getList()
}
const onPageChange = (val) => {
  pagination.pageNum = val
  getList()
}
const downloadUrl = VITE_APP_BASE_API + '/oss/download?fileName=成员名单表.xls'

const importFileVisible = ref(false)
const onImport = () => {
  importFileVisible.value = true
}

const importFileRef = ref()
const submitFileForm = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  importCompanyUser(formData).then((response) => {
    importFileRef.value.setLoading(false)
    if (response.resCode === '200') {
      importFileRef.value.close()
      ElMessage.success('导入成功')
      onRefresh()
    }
  })
}
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const onAdd = () => {
  type.value = 'add'
  dialogData.value = {}
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    getCompanyUser(row.comUserId).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data.userVO
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const tableRef = ref()
const onDel = (row) => {
  ElMessageBox.confirm('是否确认删除', '警告', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    delCompanyUser(row.comUserId).then((response) => {
      if (response.resCode === '200') {
        getList()
        ElMessage.success('删除成功')
      }
    })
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
const getList = () => {
  loading.value = true
  let queryParams = getFormParams()
  queryParams.comId = route.query.comId
  listCompanyUser(Object.assign({}, pagination, queryParams)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

onActivated(() => {
  getList()
})
</script>
