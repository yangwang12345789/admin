<script setup>
import { computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import useMessage from '@stores/useMessage'
import defaultSettings from '@/settings'
const router = useRouter()
const route = useRoute()
const messageStore = useMessage()

const unReadCount = computed(() => messageStore.unReadCount)
const className = computed(() => {
  if (route.path === '/news/news') {
    return 'active message-title'
  }
  return 'message-title'
})

const goNews = () => {
  router.push({
    path: '/news/news'
  })
}
onMounted(() => {
  if (defaultSettings.messageOpen) {
    messageStore.refreshMessage()
    messageStore.setMessageTime()
  }
})

onBeforeUnmount(() => {
  if (messageStore?.timer?.value) {
    clearInterval(messageStore.timer.value)
  }
})
</script>

<template>
  <div class="message-box" @click="goNews">
    <el-badge :value="unReadCount" :hidden="unReadCount === 0" :max="99" class="item">
      <span :class="className">消息通知</span>
    </el-badge>

    <el-dialog
      :title="messageStore.systemBigDialogData.noticeTitle"
      width="1000px"
      append-to-body
      :close-on-click-modal="false"
      :show-close="false"
      :model-value="messageStore.systemVisible"
      center
      :align-center="true"
    >
      <div v-html="messageStore.systemBigDialogData.content"></div>
      <template #footer>
        <div class="center">
          <el-button @click="messageStore.systemVisible = false">关 闭</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss">
.isVertical .message-box {
  display: flex;
  align-items: center;
  width: 80px;
  .item {
    display: flex;
    align-items: center;
    position: absolute;
    top: 10px;

    .message-title {
      font-size: 14px;
      color: rgb(77, 136, 254);
      cursor: pointer;
      line-height: 30px;
    }
  }
}

.message-box .el-badge__content--danger {
  border: none;
}
.isHorizontal {
  .message-box {
    line-height: 64px;
    cursor: pointer;

    .message-title.active {
      border-bottom: solid 2px #fff;
      height: 24px;
      line-height: 24px;
      display: inline-block;
    }
  }
  .el-badge__content--danger {
    top: 20px;
    right: 0;
  }
}
.notification-message-box {
  min-width: 560px;
  .el-notification__group {
    margin: 0;
    width: 100%;
  }
}

.notification-message-box,
.notification-message-box-small {
  .bussiness-msg-content {
    padding: 24px 0;
    font-size: 14px;
  }
  .footer {
    display: flex;
    justify-content: end;

    .btn {
      margin: 0 16px;
      display: inline-block;
      &:last-child {
        margin-right: 0;
      }
    }

    .time {
      flex: 1;
    }
  }
}

.notification-message-box-small {
  min-width: auto !important;
  width: 300px !important;
  .el-notification__group {
    flex: 1;
  }
  .red {
    color: red;
    cursor: inherit;
  }
  .bussiness-msg-content {
    padding: 15px 0 !important;
    font-size: 16px;
  }
}
.my-html-box {
  width: 800px !important;
  max-height: 600px;
  overflow-y: auto !important;
  .el-message-box__message {
    padding: 24px;
  }
}
</style>
