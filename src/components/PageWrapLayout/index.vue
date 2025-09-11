<template>
  <div class="m-container-layout">
    <slot></slot>
  </div>
</template>
<script setup></script>

<style lang="scss" scoped>
.m-container-layout {
  width: 100%;
  padding: 12px;
  box-sizing: border-box;
  min-height: 100%;
  background-color: #f1f1f1;
}
</style>
