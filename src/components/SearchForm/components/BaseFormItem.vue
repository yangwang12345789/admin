<template>
  <el-form-item
    v-if="config.searchType === 'input'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <Input
      v-model="value"
      v-bind="config.attrs"
      :placeholder="placeholder"
      :type="config.type"
      clearable
      @input="(v) => onInput(v, config)"
      @change="(v) => onChange(config.name, v, config)"
      @keyup.enter="enter"
    />
  </el-form-item>

  <el-form-item
    v-if="config.searchType === 'autocomplete'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <AutoComplete
      @clear="(v) => onSelectAutoList(v, config, 'clear')"
      @select="(v) => onSelectAutoList(v, config, 'select')"
      @input="(v) => onSelectAutoList(v, config, 'input')"
      v-model="value"
      v-bind="config.attrs"
      :placeholder="placeholder"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'select'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
    :id="config.name"
  >
    <el-select
      @change="(v) => onChange(config.name, v, config)"
      v-model="value"
      v-bind="config.attrs"
      :placeholder="placeholder"
      style="width: 100%"
      clearable
      :prop="config.name"
    >
      <el-option
        v-for="item in config.options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-select>
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'date-picker'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-date-picker
      format="YYYY-MM-DD"
      value-format="YYYY-MM-DD"
      v-model="value"
      v-bind="config.attrs"
      style="width: 100%"
      clearable
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'date-year'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-date-picker
      type="year"
      format="YYYY"
      value-format="YYYY-MM-DD"
      v-model="value"
      v-bind="config.attrs"
      style="width: 100%"
      clearable
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'date-month'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-date-picker
      type="month"
      format="YYYY-MM"
      value-format="YYYY-MM-DD"
      v-model="value"
      v-bind="config.attrs"
      style="width: 100%"
      clearable
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'date-time-range'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-date-picker
      clearable
      start-placeholder="开始时间"
      end-placeholder="结束时间"
      format="YYYY-MM-DD HH:mm:ss"
      value-format="YYYY-MM-DD HH:mm:ss"
      range-separator="至"
      type="datetimerange"
      v-model="value"
      v-bind="config.attrs"
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'date-range'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-date-picker
      clearable
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      format="YYYY-MM-DD"
      value-format="YYYY-MM-DD"
      range-separator="至"
      type="daterange"
      v-model="value"
      v-bind="config.attrs"
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'cascader'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-cascader
      v-model="value"
      v-bind="config.attrs"
      style="width: 100%"
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'time-select'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-time-select
      v-model="value"
      v-bind="config.attrs"
      style="width: 100%"
      clearable
      @change="(v) => onChange(config.name, v, config)"
    />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'switch'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-switch v-model="value" @change="(v) => onChange(config.name, v, config)" />
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'checkbox'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-checkbox-group v-model="value">
      <el-checkbox
        @change="(v) => onChange(config.name, v, config)"
        v-for="item in config.options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
      />
    </el-checkbox-group>
  </el-form-item>
  <el-form-item
    v-if="config.searchType === 'radio'"
    :label="config?.label"
    style="width: 100%"
    :prop="config.name"
    :label-width="config.labelWidth"
  >
    <el-radio-group v-model="value">
      <el-radio
        v-for="item in config.options"
        :key="item.value"
        :value="item.value"
        @change="(v) => onChange(config.name, v, config)"
      >
        {{ item.label }}
      </el-radio>
    </el-radio-group>
  </el-form-item>

  <InputNumberRange
    v-if="config.searchType === 'input-range'"
    :label="config?.label"
    :isInt="config?.isInt"
    v-model="value"
    v-bind="config.attrs"
    :name="config.name"
    :labelWidth="config.labelWidth || labelWidth"
    @change="(v) => onChange(config.name, v, config)"
  />
  <DateTimeRange
    v-if="config.searchType === 'date-time-range-2'"
    :label="config?.label"
    v-model="value"
    v-bind="config.attrs"
    :name="config.name"
    :labelWidth="config.labelWidth || labelWidth"
    @change="(v) => onChange(config.name, v, config)"
  />
  <DateRange
    v-if="config.searchType === 'date-range-2'"
    :label="config?.label"
    v-model="value"
    v-bind="config.attrs"
    :name="config.name"
    :labelWidth="config.labelWidth || labelWidth"
    @change="(v) => onChange(config.name, v, config)"
  />
</template>
<script setup>
import { computed } from 'vue'
import InputNumberRange from './InputNumberRange.vue'
import DateRange from './DateRange.vue'
import DateTimeRange from './DateTimeRange.vue'

const props = defineProps(['modelValue', 'config', 'labelWidth', 'placeholder'])

const emit = defineEmits(['update:modelValue', 'change', 'onSelectAutoList', 'onSubmit'])
const value = computed({
  get() {
    return props?.modelValue
  },
  set(value) {
    emit('update:modelValue', value)
  }
})
const enter = () => {
  emit('onSubmit')
}
const onChange = (name, v, config) => {
  console.log('config', name, v, config)
  if (v === '' && config.searchType === 'select') {
    setTimeout(() => {
      document.getElementById(name).querySelector('.el-select__placeholder span').textContent =
        '全部'
    }, 0)
  }
  emit('change', name, v, config)
}

const onSelectAutoList = (v, config, type) => {
  console.log('>>>onSelectAutoList', v)
  emit('onSelectAutoList', config.name, v ? v[config.searchKey] : undefined, type)
}

const onInput = (v, config) => {
  if (config.type === 'number' && v) {
    emit('update:modelValue', Number(v))
    return
  }
  emit('update:modelValue', v === '' ? undefined : v)
}
</script>
