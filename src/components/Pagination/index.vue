<template>
  <div :class="{ hidden: hidden }" class="pagination-container">
    <el-pagination
      :page-sizes="[10, 50, 100]"
      size="small"
      :background="true"
      :layout="layout"
      :current-page="pagination.pageNum"
      :page-size="pagination.pageSize"
      :total="total"
      @size-change="(val) => emit('size-change', val)"
      @current-change="(val) => emit('page-change', val)"
    />
  </div>
</template>

<script setup>
const emit = defineEmits(['size-change', 'page-change'])

let props = defineProps({
  total: {
    type: Number
  },
  pagination: {
    type: Object,
    default: () => ({
      pageNum: 1,
      pageSize: 10
    })
  },
  layout: {
    type: String,
    default: 'total, sizes, prev, pager, next'
  },
  hidden: {
    type: Boolean,
    default: false
  }
})
</script>

<style scoped>
.pagination-container {
  background: #fff;
  padding: 32px 16px;
}
.pagination-container.hidden {
  display: none;
}
</style>
