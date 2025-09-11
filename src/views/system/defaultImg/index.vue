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
      <template #imgUrl="scope">
        <el-image
          v-if="scope.row.imgUrl"
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.imgUrl.split(',')[0]"
          :preview-src-list="scope.row.imgUrl.split(',')"
        >
        </el-image>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button
            v-hasPermi="['sys:defaultImg:edit']"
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
      <defaultImgDetailDialog
        v-model="dialogVisible"
        :data="dialogData"
        :type="type"
        @onRefresh="getList"
      />
    </template>
  </PageWrapLayout>
</template>
<script setup>
import { ref, reactive, onMounted, onActivated } from 'vue'
import { columns } from './constants'
import { defaultImgList, defaultImgInfo } from '@/apis/system/defaultImg'
import defaultImgDetailDialog from '@views/system/defaultImg/defaultImgDetailDialog.vue'

defineOptions({
  name: 'DefaultImg'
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
    defaultImgInfo(row.id).then((response) => {
      if (response.resCode === '200') {
        dialogData.value = response.data
        type.value = acitonType
        dialogVisible.value = true
      }
    })
  }
}

const getList = () => {
  loading.value = true
  defaultImgList().then((response) => {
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
