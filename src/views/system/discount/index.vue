<template>
  <PageWrapLayout>
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      searchPaddingLeft="24px"
      ref="tableRef"
      :hasPagination="false"
      label-width="100px"
    >
      <template #imgPath="scope">
        <el-image
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.imgPath.split(',')[0]"
          :preview-src-list="scope.row.imgPath.split(',')"
        >
        </el-image>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['system:discount:edit']"
            size="small"
            type="primary"
            link
            icon="edit"
            @click="onEdit(scope.row, 'edit')"
            >修改</el-button
          >
        </div>
      </template>
    </TableWithSearchForm>
    <template v-if="dialogVisible">
      <discountDetailDialog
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
import { queryList, querySysDateById } from '@/apis/system/discount'
import discountDetailDialog from '@views/system/discount/discountDetailDialog.vue'

defineOptions({
  name: 'Discount'
})
const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const loading = ref(true)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

const onEdit = (row, acitonType) => {
  if (row) {
    type.value = acitonType

    querySysDateById({ id: row.id }).then((response) => {
      loading.value = false
      if (response.resCode === '200') {
        dialogData.value = response.data || {}
        dialogVisible.value = true
      }
    })
  }
}

const getList = () => {
  loading.value = true
  queryList().then((response) => {
    loading.value = false
    if (response.resCode === '200') {
      list.value = response.data || []
    }
  })
}

onActivated(() => {
  getList()
})
</script>
