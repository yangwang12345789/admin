<template>
  <el-checkbox-group v-model="regionOptionArr" @change="onCheckCityAll" :disabled="disabled">
    <el-checkbox value="allList">全国</el-checkbox>
    <el-checkbox value="remoteList">全国除偏远地区</el-checkbox>
    <el-checkbox value="jzhList">江浙沪</el-checkbox>
  </el-checkbox-group>
  <div class="block">
    <el-checkbox-group
      v-model="regionCheckedArr"
      @change="onCheckedCitiesChange"
      :disabled="disabled"
    >
      <el-checkbox v-for="city in regionArr" :key="city.id" :value="city.id"
        >{{ city.name }}
      </el-checkbox>
    </el-checkbox-group>
  </div>
</template>

<script setup>
import { partProvinceList } from '@/apis/common'
import { onMounted, ref, onActivated } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  }
})
const emit = defineEmits(['update:modelValue', 'onChange'])
let regionCheckedArr = ref([])
let regionArr = ref([])
let regionOptionArr = ref(['allList'])
const cityList = ref({})

const onCheckCityAll = (val) => {
  const _checkedVal = val[val.length - 1]
  regionOptionArr.value.length > 1 && regionOptionArr.value.splice(0, 1)

  if (_checkedVal) {
    const data = cityList.value[_checkedVal].map((item) => parseInt(item))
    regionCheckedArr.value = data

    const _ids = data.sort((a, b) => a - b)
    const _names = _ids
      .map((item) => regionArr.value.find((city) => city.id === item))
      .map((item) => item.name)

    emit('update:modelValue', _ids.join(','))
    emit('onChange', _ids.join(','), _names.join(','))
  } else {
    regionCheckedArr.value = []
    emit('update:modelValue', '')
    emit('onChange', '', '')
  }
}
const onCheckedCitiesChange = (val) => {
  const _ids = val.sort((a, b) => a - b)
  const _names = _ids
    .map((item) => regionArr.value.find((city) => city.id === item))
    .map((item) => item.name)

  emit('update:modelValue', _ids.join(','))
  emit('onChange', _ids.join(','), _names.join(','))
}

const init = () => {
  partProvinceList().then((response) => {
    cityList.value = response.data
    const _allCityData = response.data.regionList
    regionArr.value = _allCityData
    if (props.type === 'add') {
      const _ids = response.data['allList'].map((item) => parseInt(item)).sort((a, b) => a - b)
      const _names = _ids
        .map((item) => _allCityData.find((city) => city.id === item))
        .map((item) => item.name)

      // console.log('_names', _ids, _names)
      regionCheckedArr.value = _ids
      emit('update:modelValue', _ids.join(','))
      emit('onChange', _ids.join(','), _names.join(','))
    }
  })
}

onMounted(() => {
  init()
})

onActivated(() => {
  init()
})

defineExpose({
  setCheckIds: (regionIds) => {
    regionOptionArr.value = ['allList']
    if (!regionIds) {
      return
    }
    const _idsArr = regionIds.split(',').map((item) => parseInt(item))
    const _val =
      _idsArr.indexOf(3515) > -1 ? ['allList'] : _idsArr.length === 3 ? ['jzhList'] : ['remoteList']

    regionOptionArr.value = _val
    regionCheckedArr.value = _idsArr
  }
})
</script>
