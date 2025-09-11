<template>
  <template v-if="scope.row && scope.row[name] !== '' && mapping.get(scope.row[name])">
    <template v-if="!isSpan">
      <el-tag :type="mapping.get(scope.row[name])?.type">{{
        mapping.get(scope.row[name])?.label
      }}</el-tag>
    </template>
    <template v-else>
      <span>{{ mapping.get(scope.row[name])?.label }}</span>
    </template>
  </template>

  <span v-else>-</span>
</template>

<script setup>
const props = defineProps(['scope', 'isSpan', 'mapping', 'name'])
</script>
