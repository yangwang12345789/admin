<template>
  <slot></slot>
  <el-button type="primary" plain @click="getCode">
    <span v-show="show">获取验证码</span>
    <span v-show="!show" class="count">重新发送({{ count }}s)</span>
  </el-button>
</template>
<script setup>
import { ref } from 'vue'
const emit = defineEmits(['getCode'])
const TIME_COUNT = 60
const show = ref(true)
const timer = ref()
const count = ref()
const getCode = () => {
  if (show.value) {
    emit('getCode', () => {
      // 验证码倒计时
      if (!timer.value) {
        count.value = TIME_COUNT
        show.value = false
        timer.value = setInterval(() => {
          if (count.value > 0 && count.value <= TIME_COUNT) {
            count.value--
          } else {
            show.value = true
            clearInterval(timer.value)
            timer.value = null
          }
        }, 1000)
      }
    })
  }
}
</script>
