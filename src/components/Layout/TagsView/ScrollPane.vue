<template>
  <el-scrollbar ref="scrollContainerRef" class="scroll-container" always>
    <slot />
  </el-scrollbar>
</template>

<script setup>
import { ref, getCurrentInstance } from 'vue'
const tagAndTagSpacing = 4
const instance = getCurrentInstance()
const scrollContainerRef = ref()

const moveToTarget = (currentTag) => {
  const $container = scrollContainerRef.value.$el
  const $containerWidth = $container.offsetWidth
  const $scrollWrapper = scrollContainerRef.value.wrapRef
  const tagList = instance.parent.refs.tagsRef

  let firstTag = null
  let lastTag = null

  // find first tag and last tag
  if (tagList.length > 0) {
    firstTag = tagList[0]
    lastTag = tagList[tagList.length - 1]
  }

  if (firstTag === currentTag) {
    scrollContainerRef.value.setScrollLeft(0)
  } else if (lastTag === currentTag) {
    scrollContainerRef.value.setScrollLeft($scrollWrapper.scrollWidth - $containerWidth)
  } else {
    // find preTag and nextTag
    const currentIndex = tagList.findIndex((item) => item === currentTag)
    const prevTag = tagList[currentIndex - 1]
    const nextTag = tagList[currentIndex + 1]

    // the tag's offsetLeft after of nextTag
    const afterNextTagOffsetLeft =
      nextTag.$el.offsetLeft + nextTag.$el.offsetWidth + tagAndTagSpacing

    // the tag's offsetLeft before of prevTag
    const beforePrevTagOffsetLeft = prevTag.$el.offsetLeft - tagAndTagSpacing

    if (afterNextTagOffsetLeft > $scrollWrapper.scrollLeft + $containerWidth) {
      scrollContainerRef.value.setScrollLeft(afterNextTagOffsetLeft - $containerWidth)
    } else if (beforePrevTagOffsetLeft < $scrollWrapper.scrollLeft) {
      scrollContainerRef.value.setScrollLeft(beforePrevTagOffsetLeft)
    }
  }
}

defineExpose({
  scrollContainerRef,
  moveToTarget
})
</script>

<style lang="scss" scoped>
.scroll-container {
  white-space: nowrap;
  position: relative;
  // overflow: hidden;
  width: 100%;
  :v-deep {
    .el-scrollbar__bar {
      bottom: 0px;
    }
    .el-scrollbar__wrap {
      height: 49px;
    }
  }
}
</style>
