<template>
  <el-dialog
    :align-center="true"
    title="登记校验数据管理"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <TableWithSearchForm
      :loading="loading"
      :columns="columns"
      :data="list"
      :total="total"
      :pagination="pagination"
      @size-change="onSizeChange"
      @page-change="onPageChange"
    >
      <template v-if="columns.length > 1" #btn>
        <el-button size="small" type="primary" @click="onAdd" icon="Plus">新增</el-button>
        <el-button type="success" icon="upload" size="small" @click="onImport">导入</el-button>
      </template>
      <template #isRequired="scope">
        {{ scope.row.isRequired === 0 ? '是' : '否' }}
      </template>

      <template #isCheck="scope">
        {{ scope.row.isCheck === 0 ? '是' : '否' }}
      </template>

      <template #attrInputType="scope">
        {{ scope.row.attrInputType === 0 ? '文本' : '下拉选择' }}
        <div>{{ scope.row.dropdownOptionValues }}</div>
      </template>

      <template #operation="scope">
        <div class="flex">
          <el-button size="small" type="primary" link icon="edit" @click="onEdit(scope.row)"
            >修改</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="importFileVisible">
    <importFile
      ref="importFileRef"
      v-model="importFileVisible"
      @onSubmit="submitFileForm"
      title="导入"
    >
      <template #download>
        <div class="link">
          <a :href="downloadUrl" onclick="window.event.cancelBubble=true">下载模板</a>
        </div>
      </template>
    </importFile>
  </template>
  <template v-if="dialogVisible">
    <registrationInfoListDetailDialog
      v-model="dialogVisible"
      :data="dialogData"
      :type="type"
      @onRefresh="getList"
      :columns="columns.filter((item) => item.name !== 'operation')"
    />
  </template>
</template>
<script setup>
import {
  queryRegistrationInitList,
  queryRegistartionInit,
  saveRegistartionInit,
  updateRegistartionInit
} from '@/apis/gift/giftCard'
import importFile from '@views/components/importFile.vue'
import registrationInfoListDetailDialog from '@views/gift/giftCard/registrationInfoListDetailDialog.vue'
import { VITE_APP_BASE_API } from '@/utils/getEnv'
import { ref, onMounted, reactive, watchEffect } from 'vue'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])
const loading = ref(true)
const total = ref(0)
let columns = reactive([])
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
const close = () => {
  emit('update:modelValue', false)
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
  // importCompanyUser(formData).then((response) => {
  //   importFileRef.value.setLoading(false)
  //   if (response.resCode === '200') {
  //     importFileRef.value.close()
  //     ElMessage.success('导入成功')
  //     onRefresh()
  //   }
  // })
}

const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const onAdd = () => {
  type.value = 'add'
  const boxTempId = props.data.boxTempId
  dialogData.value = { boxTempId }
  dialogVisible.value = true
}

const onEdit = (row) => {
  if (row) {
    const boxTempId = props.data.boxTempId
    queryRegistartionInit({ id: row.id }).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = {
          ...response.data,
          boxTempId
        }
        type.value = 'edit'
        dialogVisible.value = true
      }
    })
  }
}

const getList = () => {
  loading.value = true
  const boxTempId = props.data.boxTempId
  queryRegistrationInitList(Object.assign({}, { boxTempId }, pagination)).then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data?.list || []
      total.value = response.data?.totalCount || 0
    }
  })
}

watchEffect(() => {
  if (props.data.list.length > 0) {
    columns = props.data.list
      .map((item) => {
        return {
          name: item.attrKey,
          label: item.attrName
        }
      })
      .concat([
        {
          name: 'operation',
          slot: true,
          align: 'center',
          label: '操作',
          width: 80
        }
      ])
  }
})

onMounted(() => {
  getList()
})
</script>
