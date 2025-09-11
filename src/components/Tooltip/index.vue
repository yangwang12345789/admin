<template>
  <el-tooltip
    :disabled="isShowTooltip"
    :content="content"
    placement="top"
    :visible="visible"
    :popper-class="className"
  >
    <div
      :ref="setItemRef"
      class="margin10 tooltip"
      :style="{ '-webkit-line-clamp': row }"
      @mouseover="onMouseOver(refName)"
      @mouseleave="visible = false"
      popper-class="table-tooltip"
    >
      {{ content }}
    </div>
  </el-tooltip>
</template>

<script setup>
import { ref, defineProps } from 'vue'
// 当鼠标离开当前内容位置时，立即隐藏弹出层内容
const visible = ref(false)
const props = defineProps({
  // 显示的文字内容
  content: {
    type: String,
    default: ''
  },
  // 外层框的样式，在传入的这个类名中设置文字显示的宽度
  className: {
    type: String,
    default: 'w200'
  },
  // 为页面文字标识（如在同一页面中调用多次组件，此参数不可重复）
  refName: {
    type: String,
    default: ''
  },
  row: {
    type: Number,
    default: 1
  }
})

const iframeRefs = ref({})
const setItemRef = (el, key) => {
  if (el) {
    iframeRefs.value[props.refName] = el
  }
}
const isShowTooltip = ref(true)
const onMouseOver = (str) => {
  visible.value = true
  let parentWidth = iframeRefs.value[str]?.parentNode?.offsetHeight
  let contentWidth = iframeRefs.value[str]?.scrollHeight
  // 判断是否开启tooltip功能
  if (contentWidth > parentWidth) {
    isShowTooltip.value = false
  } else {
    isShowTooltip.value = true
  }
}
</script>

<style scoped>
.tooltip {
  display: -webkit-box;
  display: -moz-box;
  -webkit-box-orient: vertical;
  -moz-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-all;
}
.table-tooltip {
  transition: transform 0.3s var(--el-transition-function-fast-bezier);
}
.w200 {
  max-width: 200px;
}
</style>
