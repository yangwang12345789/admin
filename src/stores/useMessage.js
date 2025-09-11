import { defineStore } from 'pinia'
import { ref, nextTick, reactive } from 'vue'
import { noticemarkReadNotice, getUnreadNews } from '@/apis/login'
import { businessTypeOptionsMapping } from '@/apis/common'
import { ElNotification as Notification, ElMessageBox } from 'element-plus'
import defaultSettings from '@/settings'
import { useRouter } from 'vue-router'

const useMessage = defineStore('message', () => {
  const router = useRouter()
  const unReadCount = ref(0)
  const timer = ref(null)
  const systemVisible = ref(false)
  const systemBigDialogData = ref({})
  const messageList = ref([])
  let newsInfo = reactive({})
  const lastNotificationRef = ref()
  const notificationRef = ref()
  const lastUnReadCount = ref(0)
  //   清除页面所有弹出的信息弹窗
  const removeAllNotification = () => {
    lastNotificationRef.value?.close()
    notificationRef.value?.close()
  }
  //  去消息中心
  const goToMessageCenter = () => {
    router.push({
      path: `/news/news`,
      query: {
        status: -1
      }
    })
    lastNotificationRef.value?.close()
  }
  // 显示折叠悬浮弹窗
  const showCollapseNotify = () => {
    const lastNotificationClass = `last-notification-message-box`
    lastNotificationRef.value = Notification({
      title: '消息通知',
      dangerouslyUseHTMLString: true,
      message: `<div>
              <div class="bussiness-msg-content">
                你当前有<span class="red">${lastUnReadCount.value}</span>条未读消息
              </div>
              <div class="footer">
                <div class="btn link ${lastNotificationClass}">去查看</div>
                </div>
              </div>`,
      duration: 0,
      offset: 0,
      position: 'bottom-right',
      customClass: `notification-message-box-small`
    })
    nextTick(() => {
      setTimeout(() => {
        // 使用Vue.nextTick确保DOM更新后绑定事件
        const lastNotificationClassDom = document.querySelector(`.${lastNotificationClass}`)

        if (lastNotificationClassDom) {
          lastNotificationClassDom.addEventListener('click', () => {
            goToMessageCenter()
          })
        }
      }, 1000)
    })
  }
  // 显示悬浮消息
  const showSingleBussinessNotify = () => {
    messageList.value.forEach((item) => {
      if (item.noticeUse === 2) {
        const toClass = `to-bussiness-detail-btn-${item.noticeId}`
        const noMindClass = `set-read-btn-${item.noticeId}`

        notificationRef.value = Notification({
          title: item?.title,
          dangerouslyUseHTMLString: true,
          message: `<div>
          <div class="bussiness-msg-content">
            ${item.content}
          </div>
          <div class="footer">
            <div class="time">${item.createTime}</div>
            <div class="btn link ${toClass}">${item.businessType === 7 ? '去查看' : item.businessType === 10 ? '查看详情' : '去处理'}</div>
            <div class="btn link ${noMindClass}">不再提醒</div>
            </div>
          </div>`,
          duration: 0,
          offset: 0,
          position: 'bottom-right',
          customClass: `notification-message-box notification-message-box-${item.noticeId}`
        })
        setTimeout(() => {
          // 使用Vue.nextTick确保DOM更新后绑定事件
          const toClassDom = document.querySelector(`.${toClass}`)
          const noMindClassDom = document.querySelector(`.${noMindClass}`)

          if (toClassDom) {
            toClassDom.addEventListener('click', () => {
              goToBussinessDetail(item)
            })
          }
          if (noMindClassDom) {
            noMindClassDom.addEventListener('click', () => {
              handleClickNotRemind(item)
            })
          }
        }, 1000)
      }
    })
  }
  // 展示大弹窗
  const showBigModalNotify = () => {
    const firstBigSym = messageList.value.filter((item) => item.noticeUse === 1)
    if (firstBigSym.length > 0) {
      setRead(firstBigSym[0]).then(() => {
        systemVisible.value = true
      })
    }
  }
  //   查询消息未读接口
  const refreshMessageOld = () => {
    getUnreadNews().then((response) => {
      if (response.resCode === '200') {
        unReadCount.value = response.data.unReadCount
        messageList.value = response.data.noticeList || []

        removeAllNotification()
        if (response.data.unReadCount === 0) {
          return
        }
        // 铺满整个屏幕大于1个 只展示一个弹框跳转个人中心
        if (messageList.value.filter((item) => item?.noticeUse === 2).length > 1) {
          lastUnReadCount.value = response.data.unReadCount
          // 弹框折叠信息
          showCollapseNotify()
        } else {
          // 只有一条业务信息弹窗
          showSingleBussinessNotify()
        }

        showBigModalNotify()
      }
      if (response.resCode !== '200') {
        if (timer.value) clearInterval(timer.value)
      }
    })
  }

  const refreshMessage = () => {
    getUnreadNews().then((response) => {
      if (response.resCode === '200') {
        removeAllNotification()
        systemVisible.value = false

        const data = response.data
        if (data?.noticeId) {
          systemBigDialogData.value = data
          systemVisible.value = true

          noticemarkReadNotice(data.noticeId).then((response) => {
            if (response.resCode === '200') {
            }
          })
        }
      }

      if (response.resCode !== '200') {
        if (timer.value) clearInterval(timer.value)
      }
    })
  }
  // 开始轮询
  const setMessageTime = () => {
    timer.value = setInterval(() => {
      refreshMessage()
    }, defaultSettings.messageTime * 1000)
  }

  //   设置已读
  const setRead = (arg) => {
    return new Promise((resolve, reject) => {
      if (arg.isRead === 0) {
        noticemarkReadNotice(arg.noticeId).then((response) => {
          if (response.resCode === '200') {
            unReadCount.value = response.data.unReadCount
            newsInfo = response.data.sysNoticeVO
            messageList.value = messageList.value.filter((item) => item.noticeId !== arg.noticeId)
            resolve(true)
          }
        })
      } else {
        resolve(true)
      }
    })
  }
  // 去处理 点击逻辑
  const goToBussinessDetail = (arg) => {
    setRead(arg).then(() => {
      notificationRef.value?.close()
      const link = businessTypeOptionsMapping.get(arg.businessType)?.link

      if (arg.businessType === 10) {
        ElMessageBox.alert(arg.introduce, '查看详情', {
          confirmButtonText: '关闭',
          dangerouslyUseHTMLString: true,
          customClass: 'my-html-box'
        })
        return
      }

      if (link) {
        router.push({
          path: link,
          query: {
            id: arg?.businessDataId
          }
        })
      }
    })
  }

  //   不再提醒
  const handleClickNotRemind = (arg) => {
    setRead(arg).then(() => {
      notificationRef.value?.close()
    })
  }
  const setUnreadCount = (count) => {
    unReadCount.value = count
  }

  return {
    timer,
    unReadCount,
    setUnreadCount,
    systemVisible,
    systemBigDialogData,
    newsInfo,
    setRead,
    handleClickNotRemind,
    goToMessageCenter,
    goToBussinessDetail,
    setMessageTime,
    refreshMessage
  }
})

export default useMessage
