<template>
  <el-autocomplete
    :model-value="modelValue"
    :fetch-suggestions="queryBrandSearch"
    :placeholder="placeholder"
    :trigger-on-focus="true"
    :highlight-first-item="highlightFirstItem"
    :disabled="disabled"
    :placement="placement"
    :fit-input-width="true"
    clearable
    value-key="value"
    @select="onSelect"
    @input="onInput"
    @clear="onClear"
    @blur="onBlur"
  />
</template>

<script setup>
import { onMounted, ref } from 'vue'
import isEmpty from 'lodash/isEmpty'
import { cloneDeep } from 'lodash'
const props = defineProps([
  'modelValue',
  'suggestionsApi',
  'placeholder',
  'nameKey',
  'valueKey',
  'searchKey',
  'highlightFirstItem',
  'disabled',
  'hasNo',
  'isNotEmpty',
  'arrayKey',
  'placement',
  'searchData'
])
const emit = defineEmits([
  'select',
  'clear',
  'input',
  'update:modelValue',
  'transformValue',
  'load'
])
const list = ref([])
let currentRequestId = 0
const queryBrandSearch = (queryString, cb) => {
  const requestId = ++currentRequestId
  console.log('queryString', queryString)

  const data = {
    ...props.searchData,
    [props.searchKey || props.nameKey]: queryString === 'null' ? undefined : queryString
  }
  if (props.isNotEmpty && queryString === '') {
    cb([])
    return
  }

  if (queryString === '' && list.value.length > 0) {
    cb(list.value)
    return
  }

  props.suggestionsApi(data).then((response) => {
    if (response.resCode !== '200') return
    let result = props.arrayKey ? response.data[props.arrayKey] : response.data
    console.log('>>> result', result)
    if (result === null || result.length === 0) {
      cb([])
      return
    }

    if (!Array.isArray(result) && !isEmpty(result)) {
      result = [result]
    }
    const results = result.map((item) => ({
      ...item,
      value: props.hasNo ? `${item[props.valueKey]} - ${item[props.nameKey]}` : item[props.nameKey],
      id: item[props.valueKey]
    }))

    if (requestId === currentRequestId) {
      if (queryString === '') {
        list.value = cloneDeep(results)
        emit('load', results)
      }
      cb(results)
    }
  })
}
const onInput = (val) => {
  selectId.value=undefined;
  emit('update:modelValue', val)
  emit('input', val)
  if (!val) {
    emit('clear')
  }
}
const onClear = () => {
  selectId.value=undefined;
  emit('update:modelValue', undefined)
  emit('select', {})
  emit('clear')
}
const selectId=ref()
const onSelect = (val) => {

  selectId.value=val;
  emit('select', val)
}

const onBlur = (e) => {
  const value = e.target.value

  if (!value) {
    return
  }
  if(!!selectId.value){
    return
  }

  try {
    const _filter = list.value.find(
      (item) =>
        item[props.nameKey]?.toString()?.toLowerCase() === value?.toString()?.toLowerCase() ||
        item[props.valueKey]?.toString()?.toLowerCase() === value?.toString()?.toLowerCase() ||
        `${item[props.valueKey]} - ${item[props.nameKey]}` === value
    )
    console.log('>>_filter', _filter)

    if (props.isNotEmpty === true) {
      return
    }
    if (_filter) {
      emit('select', _filter)
    } else {
      emit('select', {})
    }
  } catch (err) {
    console.log("err",err)
  }
}

onMounted(() => {
  queryBrandSearch('', () => {})
})
</script>
