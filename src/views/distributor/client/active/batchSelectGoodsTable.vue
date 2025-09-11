<template>
  <el-table :data="goodsList">
    <el-table-column label="序号" width="120" type="index" align="center" prop="index">
      <template #default="scope">{{ scope.$index + 1 }} </template>
    </el-table-column>
    <el-table-column label="商品编码" width="120" prop="goodsNo" />
    <el-table-column label="商品名称" prop="goodsName" />
    <el-table-column label="售价" width="120">
      <template #default="scope">
        <el-form-item
          class="no-margin"
          label-width="0px"
          :prop="'goodsList.' + scope.$index + '.goodsSellPrice'"
          :rules="[{ required: true, message: '请输入售价', trigger: 'blur' }]"
        >
          <el-input
            v-model="scope.row.goodsSellPrice"
            @input="
              numberFn({
                data: goodsList[scope.$index],
                name: `goodsSellPrice`,
                isInt: true
              })
            "
          />
        </el-form-item>
      </template>
    </el-table-column>
    <el-table-column label="供货价" width="120">
      <template #default="scope">
        <el-form-item
          class="no-margin"
          label-width="0px"
          :prop="'goodsList.' + scope.$index + '.distributorCostPrice'"
          :rules="[{ required: true, message: '请输入供货价', trigger: 'blur' }]"
        >
          <el-input
            v-model="scope.row.distributorCostPrice"
            @input="
              numberFn({
                data: goodsList[scope.$index],
                name: `distributorCostPrice`
              })
            "
          />
        </el-form-item>
      </template>
    </el-table-column>
    <el-table-column label="库存" align="center" width="120" prop="goodsStock" />
    <el-table-column label="排序" width="150">
      <template #default="scope">
        <el-input
          v-model="scope.row.sort"
          @input="
            numberFn({
              data: goodsList[scope.$index],
              name: `sort`,
              isInt: true
            })
          "
        />
      </template>
    </el-table-column>
    <el-table-column v-if="hasDelete" label="操作" width="150" align="center">
      <template #default="scope">
        <el-button type="danger" @click="onDel(scope)" icon="Delete" link>删除</el-button>
      </template>
    </el-table-column>
  </el-table>
</template>
<script setup>
import { onMounted, ref, watch } from 'vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [] // 使用函数返回默认值，避免引用问题
  },
  hasDelete: {
    type: Boolean,
    default: false
  }
})
const goodsList = ref(props.modelValue || [])

// 监听 props.modelValue 的变化，并更新 goodsList
watch(
  () => props.modelValue,
  (newVal) => {
    goodsList.value = newVal || []
  },
  { deep: true }
) // 如果需要深度监听，可以添加 deep: true

// 如果需要将 goodsList 的变化反馈给父组件，可以添加 emit
const emit = defineEmits(['update:modelValue'])
watch(
  goodsList,
  (newVal) => {
    emit('update:modelValue', newVal)
  },
  { deep: true }
)

const onDel = (scope) => {
  goodsList.value.splice(scope.$index, 1)
  emit('update:modelValue', goodsList.value)
}
</script>
