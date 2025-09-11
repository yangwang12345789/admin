<template>
  <div class="container">
    <!-- 批量操作部分 -->
    <div class="section">
      <h2 class="subtitle">批量操作</h2>
      <div class="button-group">
        <el-button
          v-hasPermi="['sys:gallery:batchAddGoods']"
          type="success"
          icon="plus"
          size="large"
          @click="onSetting('add')"
          class="btn"
          >批量新增商城商品</el-button
        >
        <el-button
          v-hasPermi="['sys:gallery:batchEditGoodsPrice']"
          type="primary"
          icon="edit"
          size="large"
          @click="onSetting('price')"
          class="btn"
          >批量修改商城商品价格</el-button
        >
        <el-button
          v-hasPermi="['sys:gallery:batchOnAndOffGoods']"
          type="warning"
          icon="setting"
          size="large"
          @click="onSetting('onAndoff')"
          class="btn"
          >商品批量上/下架</el-button
        >
      </div>
    </div>

    <!-- 商城工具部分 -->
    <div class="section">
      <h2 class="subtitle">商城工具</h2>
      <div class="button-group">
        <el-button
          v-hasPermi="['sys:gallery:batchCopy']"
          type="success"
          icon="CopyDocument"
          size="large"
          @click="onCopy"
          class="btn"
          >客户商城复制</el-button
        >
        <el-button
          v-hasPermi="['sys:gallery:batchEditActive']"
          type="primary"
          size="large"
          icon="plus"
          @click="onSetting('active')"
          class="btn"
          >批量修改活动</el-button
        >
      </div>
    </div>
  </div>
  <template v-if="settingDetailVisible">
    <settingDetailDialog v-model="settingDetailVisible" :type="type" />
  </template>
  <template v-if="copyDialogVisible">
    <copyDialog v-model="copyDialogVisible" />
  </template>
</template>

<script setup>
import { ref } from 'vue'
import settingDetailDialog from './settingDetailDialog.vue'
import copyDialog from './copyDialog.vue'
const type = ref()
const settingDetailVisible = ref()
const onSetting = (_type) => {
  type.value = _type
  settingDetailVisible.value = true
}

const copyDialogVisible = ref()
const onCopy = () => {
  copyDialogVisible.value = true
}
</script>

<style scoped>
.container {
  padding: 60px;
  width: 1000px;
  margin: auto;
}
.section {
  margin-bottom: 80px;
}
.subtitle {
  color: #333;
  margin-bottom: 30px;
  /* border-left: 4px solid #409eff; */
  padding-left: 10px;
  font-size: 20px;
  font-weight: bold;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.button-group .el-button {
  margin-right: 50px;
}

.btn {
  min-width: 202px;
}
</style>
