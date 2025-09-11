<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">查看合并记录</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <div v-if="data.boxMergeLogList?.length">
      <el-col v-for="(item, index) in data.boxMergeLogList" :key="index" :span="24">
        <el-form-item :label="item.createTime">
          <Input
            :value="
              '合并凭证号为：' +
              item.mainBoxId +
              '（' +
              item.mainMergeBeforePrice +
              '元），' +
              item.viceBoxId +
              '（' +
              item.viceMergeBeforePrice +
              '元），合并后凭证号为：' +
              item.mainBoxId +
              '，金额为' +
              item.mainMergeAfterPrice
            "
            type="textarea"
            :rows="3"
            :disabled="true"
          />
        </el-form-item>
      </el-col>
    </div>
    <div v-else>暂无合并记录</div>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue'])

const close = () => {
  emit('update:modelValue', false)
}
</script>
