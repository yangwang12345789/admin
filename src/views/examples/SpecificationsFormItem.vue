<template>
  <div style="padding: 100px">
    <el-form :model="form" label-width="240">
      <SpecificationsFormItem v-model="form.cate" />
      <el-form-item label-width="0">
        <el-button @click="submit" type="primary">提 交</el-button>
      </el-form-item></el-form
    >
  </div>
</template>

<script setup>
import SpecificationsFormItem from '@components/SpecificationsFormItem/index.vue'
import { ref } from 'vue'
const form = ref({})
const submit = () => {
  console.log('提交', form.value)
}
</script>
