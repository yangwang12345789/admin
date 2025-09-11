<template>
  <PageWrapLayout>
    <el-row :gutter="20">
      <el-col :span="12">
        <el-card class="box-card">
          <div class="title-row">
            <h3>业务通知</h3>
            <div :class="businessClass" @click="setReadAll(2)">全部已读</div>
          </div>
          <ul v-if="bussinessNewsList.length > 0" class="news_list">
            <li
              v-for="item in bussinessNewsList"
              :key="item.noticeId"
              :class="item.isRead ? 'news_read' : ''"
              @click="getDetail(item.noticeId, item.noticeUse, item)"
            >
              <p>{{ item.title }}</p>
              <span>{{ item.createTime }}</span>
            </li>
          </ul>
          <div v-else>
            <el-empty description="暂无数据" />
          </div>
          <Pagination
            v-show="bussinessTotal > 0"
            :total="bussinessTotal"
            @size-change="
              (val) => {
                onSizeChange(val, 2)
              }
            "
            @page-change="
              (val) => {
                onPageChange(val, 2)
              }
            "
            :pagination="queryParams2"
          />
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card class="box-card">
          <div class="title-row">
            <h3>系统通知</h3>
            <div :class="systemClass" @click="setReadAll(1)">全部已读</div>
          </div>
          <ul v-if="systemNewsList.length > 0" class="news_list">
            <li
              v-for="item in systemNewsList"
              :key="item.noticeId"
              :class="item.isRead ? 'news_read' : ''"
              @click="getDetail(item.noticeId, item.noticeUse, item)"
            >
              <p>{{ item.title }}</p>
              <span>{{ item.createTime }}</span>
            </li>
          </ul>
          <div v-else>
            <el-empty description="暂无数据" />
          </div>
          <Pagination
            v-show="systemTotal > 0"
            :total="systemTotal"
            @size-change="
              (val) => {
                onSizeChange(val, 1)
              }
            "
            @page-change="
              (val) => {
                onPageChange(val, 1)
              }
            "
            :pagination="queryParams1"
          />
        </el-card>
      </el-col>
    </el-row>
    <el-dialog
      :align-center="true"
      @close="close"
      :title="newsInfo.title"
      v-model="dialogVisible"
      width="1000px"
    >
      <news-detail :news-info="newsInfo" />
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="close">关 闭</el-button>
        </span>
      </template>
    </el-dialog>

    <el-dialog
      :align-center="true"
      @close="businessClose"
      :title="newsInfo.title"
      v-model="businessVisible"
      width="800px"
    >
      <bussiness-news-detail :news-info="newsInfo" @goToBussinessDetail="goToBussinessDetail" />
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="businessClose">关 闭</el-button>
        </span>
      </template>
    </el-dialog>
  </PageWrapLayout>
</template>

<script>
import { noticeList, noticeInfo, setReadAll } from '@/apis/login'
import NewsDetail from '@/views/system/user/profile/newsDetail.vue'
import BussinessNewsDetail from '@/views/system/user/profile/bussinessNewsDetail.vue'
import useMessage from '@stores/useMessage'
import { ElMessage } from 'element-plus'
const messageStore = useMessage()
export default {
  name: 'News',
  components: {
    NewsDetail,
    BussinessNewsDetail
  },
  data() {
    return {
      systemNewsList: [],
      systemTotal: 0,
      systemUnReadCount: 0,
      bussinessTotal: 0,
      bussinessNewsList: [],
      bussinessUnReadCount: 0,
      // 查询参数
      queryParams1: {
        pageNum: 1,
        pageSize: 10
      },
      queryParams2: {
        pageNum: 1,
        pageSize: 10
      },
      dialogVisible: false,
      businessVisible: false,
      newsInfo: {}
    }
  },
  computed: {
    businessClass() {
      return this.bussinessUnReadCount === 0 ? 'link disabled' : 'link'
    },
    systemClass() {
      return this.systemUnReadCount === 0 ? 'link disabled' : 'link'
    }
  },
  created() {
    // this.getList(2)
    // this.getList(1)
  },
  methods: {
    getList(noticeUse) {
      noticeList({ ...this[`queryParams${noticeUse}`], noticeUse }).then((response) => {
        if (noticeUse === 1) {
          this.systemNewsList = response.data?.page?.list || []
          this.systemTotal = response.data?.page?.totalCount
          this.systemUnReadCount = response.data.totalUnreadCount || 0
        } else {
          this.bussinessNewsList = response.data?.page?.list || []
          this.bussinessTotal = response.data?.page?.totalCount
          this.bussinessUnReadCount = response.data.totalUnreadCount || 0
        }
      })
    },
    getInfo(noticeId) {
      return noticeInfo(noticeId).then((response) => {
        this.newsInfo = response.data.sysNoticeVO
        messageStore.setUnreadCount(response.data.unReadCount)
      })
    },
    getDetail(id, noticeUse, item) {
      const isRead = !!item.isRead
      this.getInfo(id).then((res) => {
        if (!isRead) this.getList(noticeUse)
      })
      if (noticeUse === 1) {
        this.dialogVisible = true
      } else {
        this.businessVisible = true
      }
    },
    goToBussinessDetail(arg) {
      this.businessVisible = false
      messageStore.goToBussinessDetail(arg)
    },
    businessClose() {
      this.businessVisible = false
    },
    close() {
      this.dialogVisible = false
    },
    setReadAll(noticeUse) {
      if (noticeUse === 2 && this.bussinessUnReadCount === 0) return
      if (noticeUse === 1 && this.systemUnReadCount === 0) return
      setReadAll({ noticeUse }).then((res) => {
        ElMessage.success('设置全部已读成功')
        this.getList(noticeUse)
        messageStore.refreshMessage()
      })
    },
    onSizeChange(val, noticeUse) {
      this[`queryParams${noticeUse}`].pageSize = val
      this.getList(noticeUse)
    },
    onPageChange(val, noticeUse) {
      this[`queryParams${noticeUse}`].pageNum = val
      this.getList(noticeUse)
    }
  }
}
</script>
<style lang="scss" scoped>
.box-card {
  min-height: 742px;
}

.news_list {
  min-height: 500px;
  li {
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 16px;
    color: #333333;
    cursor: pointer;
    p {
      &:before {
        content: '';
        display: inline-block;
        width: 8px;
        height: 8px;
        background: #f5222d;
        border-radius: 50%;
        margin-right: 8px;
      }
    }
    span {
      margin: 15px;
    }
  }
  .news_read {
    color: #999999;
    p {
      &:before {
        content: '';
        display: inline-block;
        background: #44b979;
      }
    }
  }
}
</style>
<style lang="scss" scoped>
.news_detail {
  .news_detail_box {
    width: 900px;
    margin: 0 auto;
    h3 {
      margin-top: 50px;
      text-align: center;
    }
    p {
      text-indent: 2em;
      line-height: 30px;
      color: #333;
      margin-top: 40px;
      white-space: pre-line;
    }
    span {
      display: block;
      text-align: right;
      margin-top: 130px;
    }
  }
}

.title-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 20px;
  align-items: center;
  .link {
    padding: 5 10px;
    &.disabled {
      color: gray;
      cursor: not-allowed;
    }
  }
}
</style>
