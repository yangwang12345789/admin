<template>
  <el-dialog
    :align-center="true"
    title="默认图配置"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <TableWithSearchForm
      :loading="loading"
      :columns="baseColumns"
      :data="list"
      :hasPagination="false"
      style="min-height: auto"
    >
      <template #bannerUrl="scope">
        <el-image
          :preview-teleported="true"
          style="width: 60px; height: 60px"
          :src="scope.row.bannerUrl.split(',')[0]"
          :preview-src-list="scope.row.bannerUrl.split(',')"
        >
        </el-image>
      </template>
      <template #operation="scope">
        <el-button
          size="small"
          link
          type="primary"
          icon="edit"
          @click="handleBannerConfig(scope.row)"
          >编辑</el-button
        >
      </template>
    </TableWithSearchForm>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="dialogVisible">
    <bannerFormDialog v-model="dialogVisible" :data="dialogData" @onRefresh="getList" />
  </template>
</template>
<script setup>
import { giftImgList, getMallGiftImg } from '@/apis/applets/goods'
import bannerFormDialog from '@views/applets/giftGoods/bannerFormDialog.vue'
import { ref, reactive, onMounted } from 'vue'
import { columns } from './giftBannerListTableDialogConstants'
const props = defineProps(['modelValue'])
const emit = defineEmits(['update:modelValue'])
const loading = ref(true)
import { cloneDeep } from 'lodash'
let baseColumns = reactive(cloneDeep(columns))
let list = ref([])

const close = () => {
  emit('update:modelValue', false)
}
const getList = () => {
  loading.value = true
  giftImgList().then((response) => {
    if (response.resCode === '200') {
      loading.value = false
      list.value = response.data
    }
  })
}
const dialogData = ref()
const dialogVisible = ref(false)
const handleBannerConfig = (row) => {
  getMallGiftImg(row.bannerId).then((response) => {
    const formData = response.data
    dialogData.value = {
      ...formData,
      bannerUrl:
        formData.urlScene == 1 && formData?.bannerUrl
          ? formData?.bannerUrl.split(',').map((item) => ({ fileUrl: item, isHover: false }))
          : formData?.bannerUrl
    }
    dialogVisible.value = true
  })
}
onMounted(() => {
  getList()
})
</script>
