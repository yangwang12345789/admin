<template>
  <el-input
    ref="inputRef"
    :type="type"
    :maxlength="
      type === 'textarea' && (maxlength === undefined || maxlength === null)
        ? 1000
        : type === 'text' && (maxlength === undefined || maxlength === null)
          ? 100
          : maxlength
    "
    :show-word-limit="type === 'textarea' && showWordLimit"
    v-bind="$attrs"
  >
    <template v-if="$slots.default" #default>
      <slot></slot>
    </template>
    <template v-if="$slots.prefix" #prefix>
      <slot name="prefix"></slot>
    </template>
    <template v-if="$slots.suffix" #suffix>
      <slot name="suffix"></slot>
    </template>
    <template v-if="$slots.append" #append>
      <slot name="append"></slot>
    </template>
  </el-input>
</template>

<script setup>
import { ref } from 'vue'

const inputRef = ref(null)

defineProps({
  maxlength: { type: [Number, String] },
  type: { type: String, default: 'text' },
  showWordLimit: { type: Boolean, default: true }
})

defineExpose({
  focus: () => inputRef.value?.focus?.()
})
</script>
