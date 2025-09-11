<template>
  <div v-if="tableData.length > 0" class="audit-box">
    <div v-for="(item, index) in tableData" :key="index" class="row-item">
      <div class="col col-left" :span="4">{{ item.businessName }}</div>
      <div class="col col-center num">{{ item.toDoCount }}</div>
      <div class="col col-right link" @click="goToDetail(item.businessType)">去处理</div>
    </div>
  </div>
  <div v-else>
    <el-empty :image-size="100" description="暂无数据" />
  </div>
</template>

<script>
import { businessTypeOptionsMapping } from '@/apis/common'

export default {
  props: ['tableData'],
  methods: {
    goToDetail(businessType) {
      this.$router.push({
        path: businessTypeOptionsMapping.get(businessType)?.link,
        query: { status: -1 }
      })
    }
  }
}
</script>

<style lang="scss">
.audit-box {
  .row-item {
    display: flex;
    align-items: center;
    margin-bottom: 20px;
    justify-content: space-between;
    padding-right: 200px;
    &:last-child {
      margin-bottom: 0;
    }

    .col-left {
      width: 50%;
    }
    .col-right {
      font-size: 16px;
    }
    .num {
      color: #e02020;
      font-weight: bold;
    }
    .link {
      color: rgb(77, 136, 254);
      cursor: pointer;
    }
  }
}
</style>
