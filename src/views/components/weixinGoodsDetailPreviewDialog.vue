<template>
  <el-dialog
    draggable
    :align-center="true"
    title="效果预览"
    :model-value="modelValue"
    width="500px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <webGoodsDetail
      :goods-info-obj="data"
      :detailImgStr="detailImgStr"
      :moreImgsrc="moreImgsrc"
    ></webGoodsDetail>
  </el-dialog>
</template>
<script setup>
import webGoodsDetail from './webGoodsDetail.vue'

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  data: {
    type: Object,
    default: {}
  },
  detailImgStr: {
    type: String,
    default: 'detailUrl'
  },
  moreImgsrc: {
    type: String,
    default: 'moreUrl'
  }
})
const emit = defineEmits(['update:modelValue'])

const close = () => {
  emit('update:modelValue', false)
}
</script>
