<template>
  <div class="link-copy-wrapper">
    <!-- 可点击的链接文本 -->
    <span class="custom-link" @click="handleCopy(link)">
      {{ link }}
    </span>

    <!-- 复制图标 -->
    <el-icon class="copy-icon" :color="isCopied ? '#67c23a' : '#909399'" @click="handleCopy(link)">
      <el-icon><CopyDocument /></el-icon>
    </el-icon>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'

const props = defineProps({
  link: {
    type: String,
    required: true,
    default: ''
  }
})

const isCopied = ref(false)
const handleCopy = (code) => {
  try {
    var input = document.createElement('input')
    input.value = code
    document.body.appendChild(input)
    input.select()
    document.execCommand('Copy')

    ElMessage.success('复制成功')
    isCopied.value = true
    document.body.removeChild(input) // 删除临时实例
  } catch (error) {
    console.error('复制失败:', error)
  }
}
</script>

<style scoped>
.link-copy-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  user-select: none;
}

.custom-link {
  color: #409eff;
  text-decoration: none;
  transition: all 0.3s;
  cursor: pointer;
  border-bottom: 1px solid transparent;
}

.custom-link:hover {
  border-bottom-color: #409eff;
}

.copy-icon {
  font-size: 18px;
  transition: color 0.2s;
}

.copy-success {
  margin-left: 8px;
  font-size: 12px;
  opacity: 0;
  animation: fadeIn 0.3s ease;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-2px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s;
}
</style>
