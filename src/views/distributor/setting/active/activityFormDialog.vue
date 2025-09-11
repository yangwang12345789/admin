<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '配置活动' : '修改活动'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="活动名称" prop="activeName">
        <Input v-model="form.activeName" placeholder="请输入活动名称" />
      </el-form-item>

      <el-form-item label="活动标题" prop="activeTitle">
        <Input v-model="form.activeTitle" placeholder="请输入活动标题" />
      </el-form-item>
      <el-form-item label="活动副标题" prop="activeSubtitle">
        <Input v-model="form.activeSubtitle" placeholder="请输入活动副标题" />
      </el-form-item>
      <el-form-item label="活动副标题2" prop="activeSubtitle2">
        <Input v-model="form.activeSubtitle2" placeholder="请输入活动副标题" />
      </el-form-item>
      <el-form-item label="活动位置" prop="activeFloor">
        <el-select
          :disabled="true"
          v-model="form.activeFloor"
          placeholder="请选择活动位置"
          style="width: 100%"
        >
          <el-option
            v-for="dict in activeFloorOptions"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="活动链接" prop="activeJump">
        <el-radio-group v-model="form.activeJump" @change="onClearGoods">
          <el-radio :value="item.value" :key="item.value" v-for="item in activeJumpOptions">{{
            item.label
          }}</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.activeJump === 1">
        <el-form-item
          label="选择商品"
          prop="goodsName"
          class="input-required"
          :rules="[{ required: true, message: '请选择商品', trigger: 'change' }]"
        >
          <AutoComplete
            v-model="form.goodsName"
            placeholder="请选择商品"
            :suggestionsApi="goodsApi"
            valueKey="goodsNo"
            nameKey="goodsName"
            @select="onSelectGoods"
            @clear="onClearGoods"
            arrayKey="list"
            :searchData="searchData"
          />
        </el-form-item>
        <el-form-item label="商品编码">
          <Input v-model="form.goodsNo" :disabled="true" />
        </el-form-item>
        <el-form-item label="商品售价">
          <Input v-model="form.mallGoodsPrice" :disabled="true" />
        </el-form-item>
      </template>
      <el-form-item label="活动状态" prop="activeStatus">
        <el-radio-group v-model="form.activeStatus">
          <el-radio :value="item.value" :key="item.value" v-for="item in activeStatusOptions">{{
            item.label
          }}</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="排序" prop="sort" class="input-required">
        <Input
          @input="
            numberFn({
              data: form,
              name: `sort`,
              isInt: true
            })
          "
          placeholder="请输入排序"
          v-model="form.sort"
        />
      </el-form-item>
      <el-form-item
        label="活动图片"
        prop="activeImg"
        :rules="
          [1, 7].includes(form.activeFloor)
            ? [{ required: true, message: '请选择活动图片', trigger: 'change' }]
            : []
        "
      >
        <UploadPreviewButton
          ref="activeImgRef"
          v-model="form.activeImg"
          @onSuccess="onValidate('activeImg')"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">取 消</el-button>
        <el-button type="primary" :loading="loading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>
<script setup>
import { ref } from 'vue'
import { ElMessage } from 'element-plus'
import {
  activeFloorOptions,
  activeJumpOptions,
  activeStatusOptions
} from '@/apis/distributor/active'
import useCommonMixins from '@/hooks/useCommonMixins'
import { cloneDeep } from 'lodash'

const { numberFn } = useCommonMixins()
const props = defineProps(['modelValue', 'data', 'type', 'goodsApi', 'searchData'])
const emit = defineEmits(['update:modelValue', 'onRefresh', 'onSubmit'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}

const onSelectGoods = (val) => {
  form.value.goodsName = val.goodsName
  form.value.goodsNo = val.goodsNo
  form.value.goodsId = val.goodsId
}
const onClearGoods = () => {
  form.value.goodsName = undefined
  form.value.goodsNo = undefined
  form.value.goodsId = undefined
}

const rules = ref({
  activeName: [{ required: true, message: '活动名称不能为空', trigger: 'change' }],
  activeTitle: [{ required: true, message: '活动标题不能为空', trigger: 'change' }],
  activeFloor: [{ required: true, message: '请选择活动位置', trigger: 'change' }],
  activeJump: [{ required: true, message: '请选择活动链接', trigger: 'change' }],
  activeStatus: [{ required: true, message: '请选择活动状态', trigger: 'change' }],
  activeImg: [{ required: true, message: '请选择图片', trigger: 'change' }],
  sort: [{ required: true, message: '请输入排序', trigger: 'blur' }],
  goodsName: [
    {
      required: true,
      message: '请选择商品',
      trigger: 'blur'
    }
  ]
})
const formRef = ref()
let form = ref(cloneDeep(props.data) || {})
const loading = ref(false)

const close = () => {
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    const formData = cloneDeep(form.value)
    if (valid) {
      console.log('submit', formData)
      emit('onSubmit', formData)
      close()
    }
  })
}
</script>
