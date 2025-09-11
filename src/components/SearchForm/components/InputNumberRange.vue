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
          <Input
            v-model="startValue"
            :placeholder="startPlaceholder"
            @blur="(e) => onBlur(e.target.value, 'start')"
            @input="(v) => numberFn(v, 'start')"
          ></Input>
        </div>
        <div class="split">
          <span class="text-gray-500">-</span>
        </div>
        <div class="flex-1">
          <Input
            v-model="endValue"
            :placeholder="endPlaceholder"
            @blur="(e) => onBlur(e.target.value, 'end')"
            @input="(v) => numberFn(v, 'end')"
          ></Input>
        </div>
      </el-form-item>
    </el-col>
  </el-row>
</template>
<script setup>
import { nextTick, ref, watch } from 'vue'

const props = defineProps({
  labelWidth: {
    type: String
  },
  label: {
    type: String,
    default: ''
  },
  isInt: {
    type: Boolean,
    default: true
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
    default: '请输入'
  },
  endPlaceholder: {
    type: String,
    default: '请输入'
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

const numberFn = (v, name) => {
  try {
    let formatOriginValue =
      v
        .toString()
        .replace(/[^\-\d.]/g, '') //只能输入   数字 小数点 -
        .replace(/\-{2,}/g, '-') // 只能出现一次-
        .replace(/^0+(\d)/, '$1') //如果第一位是 0 就替换成后面的数字
        .replace(/^\./, '0.')
        .replace(/\-/g, '') //如果第一位是 . 就 替换成  0.
        .match(/^[\d\-]*(\.?\d{0,2})/g)[0] || '' //开头只能允许数字或者 -
    let formatValue = formatOriginValue || ''

    if (props.isInt) {
      formatValue =
        formatOriginValue && formatOriginValue !== null ? parseInt(formatOriginValue) : ''
    }

    const value = name === 'start' ? [formatValue, endValue.value] : [startValue.value, formatValue]
    console.log('>>> formatOriginValue', formatOriginValue, value)
    emit('update:modelValue', value)
    return
  } catch (err) {
    console.log('numberFn >>>>', err)
  }
}

const onBlur = (v, name) => {
  nextTick(() => {
    if (
      (startValue.value && isNaN(Number(startValue.value))) ||
      (endValue.value && isNaN(Number(endValue.value)))
    ) {
      emit('update:modelValue', [null, null])
      return
    }

    if (
      name === 'start' &&
      startValue.value !== '' &&
      Number(startValue.value) > Number(endValue.value)
    ) {
      emit('update:modelValue', [startValue.value, null])
      emit('change', [startValue.value, null])
      return
    }

    if (
      name === 'end' &&
      endValue.value !== '' &&
      Number(startValue.value) > Number(endValue.value)
    ) {
      emit('update:modelValue', [null, endValue.value])
      emit('change', [null, endValue.value])
      return
    }

    emit('update:modelValue', [startValue.value, endValue.value])
    emit('change', [startValue.value, endValue.value])
  })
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
