<template>
  <el-dialog
    :align-center="true"
    :title="title"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form>
      <el-form-item label="请选择导出字段">
        <el-checkbox-group v-model="checkList">
          <el-checkbox
            v-for="item in checkoutOptionsData"
            :value="item.name"
            :key="item.name"
            :disabled="item.disabled"
            >{{ item.label }}</el-checkbox
          >
        </el-checkbox-group></el-form-item
      >
    </el-form>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button
          type="primary"
          :loading="exportLoading"
          :disabled="exportLoading"
          @click="handleExport"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { onMounted, ref } from 'vue'
import { onCommonExport } from '@/utils'

const props = defineProps({
  modelValue: {
    modelValue: Boolean,
    default: false
  },
  title: {
    type: String,
    default: '导出'
  },
  downloadTitle: {
    type: String,
    default: '订单报表明细'
  },
  fetchApi: {
    type: Function,
    default: () => {}
  },
  exportUrl: {
    type: String,
    default: ''
  },
  params: {
    type: Object,
    default: {}
  },
  queryParams: {
    type: Object,
    default: {}
  }
})
const emit = defineEmits(['update:modelValue' ])

const close = () => {
  emit('update:modelValue', false)
}

const exportLoading = ref(false)
const handleExport = () => {
  exportLoading.value = true
  onCommonExport({
    onSuccess: () => {
      exportLoading.value = false
      close()
    },
    queryParams: {
      ...props.queryParams,
      filedNameList: checkList.value
    },
    url: props.exportUrl,
    downloadTitle: props.downloadTitle,
    isXlsx: true
  })
}

const checkList = ref([])
const checkoutOptionsData = ref([])
onMounted(() => {
  props.fetchApi().then((res) => {
    if (res.resCode === '200') {
      const _data = res.data || []
      checkList.value = _data.filter((item) => item.default).map((item) => item.name)

      checkoutOptionsData.value = _data
    }
  })
})
</script>
