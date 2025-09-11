<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">生成礼券</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-table :data="miniGiftCardTableDialogData" style="margin-bottom: 30px" :border="true">
      <el-table-column prop="boxShowPrice" label="礼券面值" align="center" width="100" />
      <el-table-column prop="boxNum" label="礼券数量" align="center" width="100" />
      <el-table-column prop="boxType" label="礼券类型" align="center" width="120">
        <template #default="scope">
          <EnumTag :mapping="projectGiftCardBoxTypeOptionsMapping" name="boxType" :scope="scope" />
        </template>
      </el-table-column>
      <el-table-column prop="boxTitle" label="提领页面标题" align="center" width="120" />
      <el-table-column prop="limitTime" label="有效日期" align="center" width="150" />
      <el-table-column prop="boxMall" label="礼券商城" align="center" width="250" />
      <el-table-column label="操作" align="center" width="110" fixed="right">
        <template #default="scope">
          <el-button
            v-if="scope.row.boxGenerateStatus !== 1"
            link
            type="primary"
            icon="CircleCheckFilled"
            @click="handleCreateSingleCard(scope.row)"
            >生成
          </el-button>
        </template>
      </el-table-column>
    </el-table>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
  <template v-if="miniGiftCardFormDialogVisible">
    <giftCardDetailDialog
      ref="giftCardDetailDialogRef"
      v-model="miniGiftCardFormDialogVisible"
      :data="miniGiftCardFormDialogData"
      title="生成礼券"
      type="project"
      @onSubmit="onSubmit"
    />
  </template>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import {
  queryProjectBoxData,
  queryReadyCreateBox,
  boxDataGenerateBoxInfo,
  projectGiftCardBoxTypeOptionsMapping
} from '@/apis/project/order'

import { ElMessage } from 'element-plus'
import giftCardDetailDialog from '@views/gift/giftCard/giftCardDetailDialog.vue'
const props = defineProps(['modelValue', 'data', 'recordId'])
const emit = defineEmits(['update:modelValue', 'onSubmit', 'onRefresh'])

const giftCardDetailDialogRef = ref()
const close = () => {
  emit('update:modelValue', false)
}

const miniGiftCardFormDialogData = ref()
const miniGiftCardFormDialogVisible = ref(false)
const handleCreateSingleCard = (row) => {
  queryReadyCreateBox({
    projectBoxId: row.projectBoxId
  }).then((response) => {
    if (response.resCode === '200') {
      miniGiftCardFormDialogData.value = response.data
      miniGiftCardFormDialogVisible.value = true
    }
  })
}

const onSubmit = (formData) => {
  boxDataGenerateBoxInfo(formData).then((response) => {
    giftCardDetailDialogRef.value?.setLoading(false)
    if (response.resCode == '200') {
      giftCardDetailDialogRef.value?.close()
      ElMessage.success('生成礼券成功')
      close()
      emit('onRefresh')
    }
  })
}
const miniGiftCardTableDialogData = ref([])
const getList = () => {
  queryProjectBoxData({ projectId: props.data.projectId }).then((response) => {
    if (response.resCode === '200') {
      miniGiftCardTableDialogData.value = response.data
    }
  })
}

onMounted(() => {
  getList()
})
</script>
