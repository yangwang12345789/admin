<template>
  <el-dialog
    :align-center="true"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
    class="my-dialog-box"
  >
    <template #header>
      <div>
        <span class="title">项目其他成本</span>
        <span class="subtitle">{{ data.projectName }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form">
      <el-table :data="form.otherCostDTOList" border class="project_goods_list_wrap">
        <el-table-column type="index" align="center" width="50" />
        <el-table-column label="费用名称" align="center">
          <template #default="scope">
            <Input
              v-model="scope.row.costType"
              type="textarea"
              :autosize="true"
              :showWordLimit="false"
              :disabled="type !== 'add'"
            />
          </template>
        </el-table-column>
        <el-table-column label="费用总价" align="center">
          <template #default="scope">
            <Input
              v-model="scope.row.costPrice"
              :disabled="type !== 'add'"
              @input="
                numberFn({
                  data: form,
                  name: `otherCostDTOList[${scope.$index}].costPrice`
                })
              "
            />
          </template>
        </el-table-column>
        <el-table-column label="费用备注" align="center">
          <template #default="scope">
            <Input
              :disabled="type !== 'add'"
              v-model="scope.row.costRemark"
              type="textarea"
              :autosize="true"
              :showWordLimit="false"
            />
          </template>
        </el-table-column>
        <el-table-column prop="createBy" label="创建人" align="center" />
        <el-table-column
          v-if="type === 'add'"
          label="操作"
          align="center"
          width="75"
          class-name="small-padding fixed-width"
        >
          <template #default="scope">
            <el-button
              type="danger"
              icon="delete"
              circle
              @click="handleCostDelete(scope.row, scope.$index)"
            />
          </template>
        </el-table-column>
        <template #append v-if="type === 'add'">
          <div style="padding: 10px">
            <el-button type="primary" size="small" icon="plus" @click="addProjectCost"
              >添加成本</el-button
            >
          </div>
        </template>
      </el-table>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button type="primary" :loading="loading" @click="submit" v-if="type === 'add'"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import cloneDeep from 'lodash/cloneDeep'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const formRef = ref()
let form = ref({
  otherCostDTOList: cloneDeep(props.data?.list || [])
})
const loading = ref(false)
/** 添加项目成本按钮操作 */
const addProjectCost = () => {
  form.value.otherCostDTOList.push({
    costType: '',
    costPrice: 0,
    costRemark: ''
  })
}
// 删除项目成本按钮操作
const handleCostDelete = (row, index) => {
  form.value.otherCostDTOList.splice(index, 1)
}
const close = () => {
  formRef.value.resetFields()
  form.value.otherCostDTOList = []
  emit('update:modelValue', false)
}

const submit = () => {
  loading.value = true
  emit('onSubmit', form.value.otherCostDTOList)
}

defineExpose({
  close,
  setLoading: (v) => {
    loading.value = v
  }
})
</script>

<style lang="scss" scoped>
.project_goods_list_wrap {
  .el-input__inner {
    padding: 0 5px;
  }

  .el-textarea__inner {
    padding: 5px;
  }
}
</style>
