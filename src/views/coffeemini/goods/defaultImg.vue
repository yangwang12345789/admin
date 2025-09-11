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
      <template #bannerUrl="scope">
        <el-image
          v-if="scope.row.bannerUrl"
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.bannerUrl.split(',')[0]"
          :preview-src-list="scope.row.bannerUrl.split(',')"
        >
        </el-image>
        <span v-else>-</span>
      </template>
      <template #iconUrl="scope">
        <el-image
          v-if="scope.row.iconUrl"
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.iconUrl.split(',')[0]"
          :preview-src-list="scope.row.iconUrl.split(',')"
        >
        </el-image>
        <span v-else>-</span>
      </template>
      <template #operation="scope">
        <div class="flex flex-center">
          <el-button size="small" type="primary" link icon="edit" @click="onEdit(scope.row, 'edit')"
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
import { ref, reactive, onMounted } from 'vue'
import { columns } from './defaultImgConstants'
import { defaultImgList, defaultImgInfo } from '@/apis/coffeemini/goods'
import defaultImgDetailDialog from '@views/coffeemini/goods/defaultImgDetailDialog.vue'

const dialogVisible = ref(false)
let dialogData = ref({})
const type = ref()
const loading = ref(true)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

const onEdit = (row, acitonType) => {
  if (row) {
    defaultImgInfo(row.bannerId).then((response) => {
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

onMounted(() => {
  getList()
})
</script>
