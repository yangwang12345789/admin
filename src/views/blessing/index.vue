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
      @size-change="onSizeChange"
      @page-change="onPageChange"
      @reset="reset"
      @on-submit="onSubmit"
      label-width="100px"
    >
      <template #btn>
        <el-button
          v-hasPermi="['blessing:temp:add']"
          type="primary"
          icon="plus"
          size="small"
          @click="handleAdd"
        >
          新增</el-button
        ></template
      >

      <template #tplType="scope">
        <EnumTag :mapping="tplTypeOptionsMapping" name="tplType" :scope="scope" />
      </template>
      <template #operation="scope">
        <el-dropdown trigger="click" popper-class="my-dropdown">
          <span class="el-dropdown-link">
            操作<el-icon class="el-icon--right"><arrow-down /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <div
                class="btn-link"
                v-hasPermi="['blessing:temp:create']"
                @click="handleCreateCard(scope.row)"
              >
                <el-icon><Clock /></el-icon>生成
              </div>
              <div
                class="btn-link"
                v-hasPermi="['blessing:temp:view']"
                @click="handleView(scope.row)"
              >
                <el-icon><View /></el-icon> 查看模版列表
              </div>
              <div
                class="btn-link"
                v-hasPermi="['blessing:temp:edit']"
                @click="handleUpdate(scope.row, 'edit')"
              >
                <el-icon><Edit /></el-icon> 修改
              </div>
              <div
                class="btn-link"
                v-hasPermi="['blessing:temp:export']"
                @click="handleExport(scope.row)"
              >
                <el-icon><Download /></el-icon> 导出
              </div>
              <div
                class="btn-link"
                v-hasPermi="['blessing:temp:active']"
                @click="handleActiveCard(scope.row)"
              >
                <el-icon><FolderChecked /></el-icon> 批量激活
              </div>
              <div
                class="btn-link"
                v-hasPermi="['blessing:temp:disActive']"
                @click="handleDisActiveCard(scope.row)"
              >
                <el-icon><FolderDelete /></el-icon> 批量关闭
              </div>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <blessingDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="createCardFormDialogVisible">
      <createCardFormDialog
        v-model="createCardFormDialogVisible"
        :data="createCardFormDialogData"
        type="create"
        :notShowLimitTime="true"
        :submitApi="generateBlessingTemp"
        title="生成"
        @onRefresh="onRefresh"
      />
    </template>
    <template v-if="codeDrawerVisible">
      <codeDrawer v-model="codeDrawerVisible" :data="codeDrawerData" />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onActivated } from 'vue'
import { columns } from './constants'
import {
  listBlessingTemp,
  getBlessingTemp,
  generateBlessingTemp,
  blessingTempBatchActive,
  blessingTempBatchDisActive,
  tplTypeOptionsMapping
} from '@/apis/blessing/blessing'
import { onCommonExport } from '@/utils'
import createCardFormDialog from '@views/components/createCardFormDialog.vue'
import blessingDetailDialog from '@views/blessing/blessingDetailDialog.vue'
import codeDrawer from '@views/blessing/codeDrawer.vue'
import { ElMessageBox, ElMessage } from 'element-plus'

defineOptions({
  name: 'BlessingTemp'
})

const dialogVisible = ref(false)
let dialogData = ref()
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
const getList = () => {
  loading.value = true
  const queryParams = getFormParams()
  listBlessingTemp(Object.assign({}, queryParams, pagination), cancleRef).then((response) => {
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

const onRefresh = () => {
  getList()
}

const createCardFormDialogVisible = ref(false)
const createCardFormDialogData = ref()
const handleCreateCard = (row) => {
  createCardFormDialogData.value = {
    tplId: row.tplId,
    subtitle: row.tplName
  }
  createCardFormDialogVisible.value = true
}
const start = 'https://image.liwuhez.com/gift/20241118/4bea75b2cd654f0f96e98014aa86ea1e.png'
const suspend = 'https://image.liwuhez.com/gift/20241118/32d20fd01a6b4d7f823a7a630b2f0102.png'
const finish = 'https://image.liwuhez.com/gift/20241118/96d58e1ee5a84cdb930fd6ff3348749e.png'

const initTplButImgRef = ref([{ fileUrl: start }, { fileUrl: suspend }, { fileUrl: finish }])
const handleAdd = () => {
  type.value = 'add'
  dialogData.value = {
    tplButImg: cloneDeep(initTplButImgRef.value)
  }
  dialogVisible.value = true
}
const codeDrawerVisible = ref(false)
const codeDrawerData = ref()
const handleView = (row) => {
  codeDrawerData.value = row
  codeDrawerVisible.value = true
}

const handleUpdate = (row, btnType) => {
  if (row) {
    getBlessingTemp(row.tplId).then((response) => {
      if (response.resCode === '200') {
        const data = response.data
        let _tplButImg
        if (data.tplButImg) {
          _tplButImg = cloneDeep(data.tplButImg.split(',')?.map((item) => ({ fileUrl: item })))
        } else {
          _tplButImg = cloneDeep(initTplButImgRef.value)
        }
        dialogData.value = {
          ...data,
          tplMusic: [
            {
              fileName: data.tplMusicName,
              fileUrl: data.tplMusic
            }
          ],
          tplButImg: _tplButImg
        }

        type.value = btnType
        dialogVisible.value = true
      }
    })
  }
}

const handleActiveCard = (row) => {
  ElMessageBox.confirm('是否确认批量激活" ' + row.tplName + ' "的模版祝福码?', '批量激活', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning'
  }).then(function () {
    blessingTempBatchActive(row.tplId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('激活成功')
      }
    })
  })
}

const handleDisActiveCard = (row) => {
  ElMessageBox.confirm('是否确认批量关闭" ' + row.tplName + ' "的模版祝福码?', '批量关闭', {
    confirmButtonText: '确定',
    cancelButtonText: '取消'
  }).then(() => {
    blessingTempBatchDisActive(row.tplId).then((response) => {
      if (response.resCode === '200') {
        onRefresh()
        ElMessage.success('关闭成功')
      }
    })
  })
}

const exportLoading = ref(false)
const handleExport = (row) => {
  if (exportLoading.value) return
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
    },
    queryParams: {
      tplId: row.tplId
    },
    url: '/admin/blessingCode/temp/exportCode',
    confirmTitle: '是否确认导出所有祝福码列表数据?',
    downloadTitle: '祝福码列表'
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
