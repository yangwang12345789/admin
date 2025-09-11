<template>
  <div v-bind="$attrs" class="inline-block" @click="handleImport">
    <slot></slot>
  </div>
  <template v-if="multipleImportOrderVisible">
    <multipleImportOrderDialog
      :type="type"
      v-model="multipleImportOrderVisible"
      @onSubmit="onMultipleImportOrder"
      ref="multipleImportOrderRef"
    />
  </template>
  <template v-if="importOrderErrorVisible">
    <importOrderErrorDialog
      v-model="importOrderErrorVisible"
      @onSubmit="onSubmitReissue"
      :isBatch="isBatch"
      :data="deliveryOrderData"
      ref="importOrderErrorRef"
    />
  </template>
</template>

<script setup>
import { ref } from 'vue'
import multipleImportOrderDialog from '@views/components/multipleImportOrderDialog.vue'
import importOrderErrorDialog from '@views/components/importOrderErrorDialog.vue'
import { ElMessage } from 'element-plus'
const props = defineProps(['isBatch', 'type', 'submitApi', 'checkApi', 'paramsData', 'successText'])
const emit = defineEmits(['onSuccess'])
const multipleImportOrderVisible = ref(false)
const multipleImportOrderRef = ref()
const importOrderErrorRef = ref()

const deliveryOrderData = ref({
  paramsData: {},
  errorData: []
})

// 批量发货或者发货验证物流单号数量小于发货数量，则做提醒
const onConfirmFlowInfo = async (res) => {
  const { data, callback } = res || {}
  if (props.type === 'againSend') {
    callback()
    return
  }

  let result = await props.checkApi(data)
  console.log('>>>> 商品发货校验结果', result)
  if (result.resCode === '200') {
    callback(result)
  }
}
const handleImport = () => {
  if (props.isBatch) {
    multipleImportOrderVisible.value = true
  } else {
    onConfirmFlowInfo({
      data: props.paramsData,
      callback: (result) => {
        if (result?.data?.sendWarn && props.type !== 'againSend') {
          deliveryOrderData.value.paramsData = props.paramsData
          deliveryOrderData.value.errorData = [result?.data?.sendWarn]
          importOrderErrorVisible.value = true
          return
        }

        props.submitApi(props.paramsData).then((response) => {
          if (response.resCode === '200') {
            ElMessage.success(props.successText)
            emit('onSuccess')
          }
        })
      }
    })
  }
}

const importOrderErrorVisible = ref(false)
const onMultipleImportOrder = (data) => {
  console.log('>>> fileUrl.value', data)
  let formData = new FormData()
  formData.append('file', data)

  onConfirmFlowInfo({
    data: formData,
    callback: (result) => {
      deliveryOrderData.value.paramsData = formData
      if (result?.data?.sendWarnList?.length > 0) {
        deliveryOrderData.value.errorData = result?.data?.sendWarnList
        deliveryOrderData.value.totalOrderCount = result?.data?.totalOrderCount
        importOrderErrorVisible.value = true
      } else {
        onSubmitReissue()
      }
    }
  })
}

const onSubmitReissue = () => {
  props.submitApi(deliveryOrderData.value.paramsData).then((response) => {
    multipleImportOrderRef.value?.setLoading(false)
    importOrderErrorRef.value?.setLoading(false)
    if (response.resCode === '200') {
      importOrderErrorVisible.value = false
      multipleImportOrderVisible.value = false
      ElMessage.success(props.successText)
      multipleImportOrderRef.value?.close()
      importOrderErrorRef.value?.close()
      emit('onSuccess')
    }
  })
}

defineExpose({
  onSingleSendOrder: () => {
    handleImport()
  },
  onBatchSendOrder: () => {
    handleImport()
  }
})
</script>
