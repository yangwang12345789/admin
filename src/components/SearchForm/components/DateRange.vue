<template>
  <el-row>
    <el-col :span="24">
      <el-form-item
        :label="label"
        style="width: 100%"
        class="flex"
        :prop="name"
        :label-width="labelWidth"
      >
        <div class="flex-1">
          <el-date-picker
            type="date"
            v-model="startValue"
            style="width: 100%"
            :placeholder="startPlaceholder"
            clearable
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            @change="(v) => onChange(v, 'start')"
          />
        </div>
        <div class="split">
          <span class="text-gray-500">-</span>
        </div>
        <div class="flex-1">
          <el-date-picker
            v-model="endValue"
            style="width: 100%"
            :placeholder="endPlaceholder"
            clearable
            type="date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD"
            @change="(v) => onChange(v, 'end')"
          />
        </div>
      </el-form-item>
    </el-col>
  </el-row>
</template>
<script setup>
import { ref, watch } from 'vue'
import dayjs from 'dayjs'
const props = defineProps({
  labelWidth: {
    type: String
  },
  label: {
    type: String,
    default: ''
  },
  name: {
    type: String,
    default: ''
  },
  modelValue: {
    type: Array,
    default: () => [null, null]
  },
  startPlaceholder: {
    type: String,
    default: '请选择'
  },
  endPlaceholder: {
    type: String,
    default: '请选择'
  }
})

const emit = defineEmits(['update:modelValue', 'change'])
const startValue = ref(props.modelValue[0])
const endValue = ref(props.modelValue[1])

watch(
  () => props.modelValue,
  (newValue) => {
    if (!Array.isArray(newValue) || newValue.length !== 2) {
      console.error('Invalid value format. Expected: [startValue, endValue]')
      return
    }
    startValue.value = newValue[0]
    endValue.value = newValue[1]
  },
  { immediate: true }
)

const onChange = (v, name) => {
  if (name === 'start' && endValue.value && dayjs(v).isAfter(dayjs(endValue.value))) {
    emit('update:modelValue', [startValue.value, null])
    emit('change', [startValue.value, null])
    return
  }

  if (name === 'end' && startValue.value && dayjs(v).isBefore(dayjs(startValue.value))) {
    emit('update:modelValue', [null, endValue.value])
    emit('change', [null, endValue.value])
    return
  }

  if (name === 'start') {
    emit('update:modelValue', [v, endValue.value])
    emit('change', [v, endValue.value])
    return
  }

  if (name === 'end') {
    emit('update:modelValue', [startValue.value, v])
    emit('change', [startValue.value, v])
    return
  }
}
</script>
<style lang="scss" scoped>
.flex {
  display: flex;
}
.flex-1 {
  flex: 1;
  margin-right: 0;
}
.split {
  padding: 0 2px;
}
.error {
  font-size: 12px;
  color: red;
  position: absolute;
  bottom: 6px;
}
</style>
