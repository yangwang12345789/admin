<template>
  <el-card class="bussiness-msg-box">
    <div v-if="newsInfo.businessType !== 10">
      <div class="bussiness-msg-content">
        {{ newsInfo.content }}
      </div>
      <div class="footer">
        <div class="btn link" @click="goToBussinessDetail(newsInfo)" style="padding: 0 20px">
          {{ newsInfo.businessType === 7 ? '去查看' : '去处理' }}
        </div>
      </div>
    </div>
    <div v-else v-html="newsInfo.introduce"></div>
  </el-card>
</template>

<script>
export default {
  name: 'BussinessNewsDetail',
  props: {
    newsInfo: {
      type: Object,
      default: {}
    }
  },
  methods: {
    goToBussinessDetail(arg) {
      this.$emit('goToBussinessDetail', arg)
    }
  }
}
</script>
<style lang="scss" scoped>
.bussiness-msg-box {
  .bussiness-msg-content {
    padding: 24px 0;
    font-size: 14px;
  }
  .footer {
    display: flex;
    justify-content: end;
  }

  .btn {
    margin: 0 16px;
    display: inline-block;
    &:last-child {
      margin-right: 0;
    }
  }
}
</style>
