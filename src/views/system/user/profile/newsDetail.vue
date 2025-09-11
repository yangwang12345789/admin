<template>
  <el-row :gutter="20">
    <el-card class="box-card news_detail">
      <div class="news_detail_box">
        <p>{{ newsInfo.content }}</p>
        <span>{{ newsInfo.createTime }}</span>
      </div>
    </el-card>
  </el-row>
</template>

<script>
export default {
  name: 'NewsDetail',
  props: {
    newsInfo: {
      type: Object,
      default: {}
    }
  }
}
</script>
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
</style>
