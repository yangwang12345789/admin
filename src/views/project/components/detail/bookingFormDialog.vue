<template>
  <el-dialog
    :align-center="true"
    title="登记信息内容"
    :model-value="modelValue"
    width="1000px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form :rules="rules" ref="formRef" :model="form" label-width="60px" :disabled="disabled">
      <el-form-item label="属性名" class="name">
        <el-tag
          v-for="(item, index) in form.list"
          :key="index"
          closable
          :disable-transitions="false"
          @close="handleClose(index)"
        >
          {{ item.attrName }}
        </el-tag>

        <Input
          v-show="inputVisible"
          ref="inputRef"
          class="input-new-tag"
          size="small"
          @blur="(e) => onConfirmInput(e.target.value)"
          v-model="attrName"
        />
        <el-button v-show="form.list.length < 5" icon="plus" size="small" @click="onAddAttrName"
          >添加</el-button
        >
      </el-form-item>
      <el-table :data="form.list" border style="width: 100%">
        <el-table-column prop="attrKey" label="属性key" align="center" />
        <el-table-column prop="attrName" label="属性名">
          <template #default="scope">
            <el-form-item
              class="no-margin"
              label-width="0px"
              :prop="`list[${scope.$index}].attrName`"
              :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            >
              <Input v-model="scope.row.attrName" placeholder="属性名" style="width: 100%" />
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="isRequired" label="是否必填">
          <template #default="scope">
            <el-form-item
              class="no-margin"
              label-width="0px"
              :prop="`list[${scope.$index}].isRequired`"
              :rules="[
                {
                  validator: validateIsEmpty,
                  message: '请选择',
                  trigger: 'change'
                }
              ]"
            >
              <el-switch
                v-model="scope.row.isRequired"
                :active-value="0"
                :inactive-value="1"
                :disabled="scope.row.isCheck === 0"
              />
              <span class="active">{{ scope.row.isRequired === 0 ? '必填' : '非必填' }}</span>
            </el-form-item>
          </template>
        </el-table-column>
        <el-table-column prop="isCheck" label="是否校验">
          <template #default="scope">
            <el-form-item
              label-width="0px"
              class="no-margin"
              :prop="`list[${scope.$index}].isCheck`"
              :rules="[
                {
                  validator: validateIsEmpty,
                  message: '请选择',
                  trigger: 'change'
                }
              ]"
            >
              <el-switch
                v-model="scope.row.isCheck"
                :active-value="0"
                :inactive-value="1"
                @change="onChangeCheck(scope.$index)"
              />
              <span class="active">{{ scope.row.isCheck === 0 ? '是' : '否' }}</span>
            </el-form-item>
          </template>
        </el-table-column>

        <el-table-column prop="attrInputType" label="输入类型">
          <template #default="scope">
            <el-form-item
              class="no-margin"
              label-width="0px"
              :prop="`list[${scope.$index}].attrInputType`"
              :rules="[
                {
                  validator: validateIsEmpty,
                  message: '请选择',
                  trigger: 'change'
                }
              ]"
            >
              <el-radio-group v-model="scope.row.attrInputType">
                <el-radio :value="0">文本</el-radio>
                <el-radio :value="1">下拉选择</el-radio>
              </el-radio-group>
            </el-form-item>

            <el-form-item
              class="no-margin"
              v-if="scope.row.attrInputType === 1"
              label-width="0px"
              :prop="`list[${scope.$index}].dropdownOptionValues`"
              :rules="[{ required: true, message: '请输入', trigger: 'blur' }]"
            >
              <Input
                placeholder="多个以逗号隔开"
                type="textarea"
                v-model="scope.row.dropdownOptionValues"
              />
            </el-form-item>
          </template>
        </el-table-column>
      </el-table>
    </el-form>
    <template #footer>
      <div class="dialog-footer" v-if="!disabled">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ElMessage } from 'element-plus'
import { ref, nextTick } from 'vue'
import cloneDeep from 'lodash/cloneDeep'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validateIsEmpty } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'disabled'])
const emit = defineEmits(['update:modelValue', 'submit'])
const rules = ref({})
const formRef = ref()
const inputVisible = ref(false)
const attrName = ref('')
let form = ref({
  list: cloneDeep(props.data || [])
})

const close = () => {
  emit('update:modelValue', false)
}

const onChangeCheck = (index) => {
  console.log('>>> onChangeCheck')
  nextTick(() => {
    const v = form.value.list[index].isCheck

    if (v === 0 && form.value.list.length > 0) {
      form.value.list[index].isRequired = 0
    }
  })
}

const submit = () => {
  formRef.value.validate((isValid) => {
    if (isValid) {
      console.log('submit', form.value.list)
      emit(
        'submit',
        form.value.list.map((item, index) => ({ ...item, attrKey: `attr${index + 1}` }))
      )
      close()
    }
  })
}
const inputRef = ref()
const onAddAttrName = () => {
  attrName.value = ''
  inputVisible.value = true
  nextTick((_) => {
    inputRef.value.focus()
  })
}
const onConfirmInput = (val) => {
  const _list = form.value.list.map((item) => item.attrName)
  if (!val) {
    ElMessage.warning('属性名不可为空')
    return
  }
  if (_list.indexOf(val) > -1) {
    ElMessage.warning('属性名不可重复')
    inputRef.value.clear()
    return
  }
  form.value.list.push({
    attrName: val,
    attrKey: `attr${form.value.list.length + 1}`,
    attrInputType: 0
  })
  inputVisible.value = false
}
const handleClose = (index) => {
  form.value.list.splice(index, 1)
}
</script>

<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.name .el-tag {
  margin-right: 16px;
}
.input-new-tag {
  width: 90px;
  margin-right: 10px;
  vertical-align: bottom;
}
.active {
  margin-left: 6px;
}
</style>
