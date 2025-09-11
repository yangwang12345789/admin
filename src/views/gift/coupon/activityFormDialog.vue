<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '配置活动' : '修改活动'"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="活动名称" prop="activeName">
        <Input v-model="form.activeName" placeholder="请输入活动名称" />
      </el-form-item>

      <el-form-item label="活动标题" prop="activeTitle">
        <Input v-model="form.activeTitle" placeholder="请输入活动标题" />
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

      <template v-if="form.activeFloor === 4">
        <el-form-item label="首页活动展示内容" prop="activeShowContent" class="line-height">
          <el-radio-group v-model="form.activeShowContent">
            <el-radio
              :value="item.value"
              :key="item.value"
              v-for="item in activeShowContentTypeOptions.filter((item) => item.value !== '')"
              >{{ item.label }}</el-radio
            >
          </el-radio-group>
        </el-form-item>
      </template>

      <el-form-item label="活动图片" prop="activeImg">
        <UploadPreviewButton v-model="form.activeImg" @onSuccess="onValidate('activeImg')" />
      </el-form-item>

      <el-form-item label="活动链接" prop="activeJump" @change="onClearGoods">
        <el-radio-group v-model="form.activeJump">
          <el-radio :value="item.value" :key="item.value" v-for="item in activeJumpOptions">{{
            item.label
          }}</el-radio>
        </el-radio-group>
      </el-form-item>

      <template v-if="form.activeJump === 1">
        <el-form-item label="选择商品" prop="goodsName" class="input-required">
          <AutoComplete
            v-model="form.goodsName"
            placeholder="请选择商品"
            :suggestionsApi="queryBoxMallGoodsByName"
            valueKey="goodsNo"
            nameKey="goodsName"
            @select="onSelectGoods"
            @clear="onClearGoods"
            :searchData="{
              mallId
            }"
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

      <el-form-item label="活动类型" prop="activeType">
        <el-radio-group v-model="form.activeType">
          <el-radio :value="item.value" :key="item.value" v-for="item in activeTypeOptions">{{
            item.label
          }}</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="活动扩展图" prop="activeExtendImg">
        <UploadPreviewButton v-model="form.activeExtendImg" />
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
  activeTypeOptions,
  activeStatusOptions,
  activeShowContentTypeOptions
} from '@/apis/gift/coupon'
import { updateMallActive, saveMallActive, queryBoxMallGoodsByName } from '@/apis/gift/coupon'
import useCommonMixins from '@/hooks/useCommonMixins'
const { validateImage } = useCommonMixins()

const props = defineProps(['modelValue', 'data', 'type', 'mallId'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onValidate = (name) => {
  formRef.value.validateField(name)
}

const onSelectGoods = (val) => {
  form.value.goodsName = val.goodsName
  form.value.goodsNo = val.goodsNo
  form.value.mallGoodsPrice = val.mallGoodsPrice
  form.value.mallGoodsId = val.mallGoodsId
}
const onClearGoods = () => {
  form.value.goodsName = undefined
  form.value.goodsNo = undefined
  form.value.mallGoodsPrice = undefined
}

const rules = ref({
  activeName: [{ required: true, message: '活动名称不能为空', trigger: 'blur' }],
  activeTitle: [{ required: true, message: '活动标题不能为空', trigger: 'blur' }],
  activeFloor: [{ required: true, message: '请选择活动位置', trigger: 'change' }],
  activeImg: [
    { required: true, message: '请选择活动图片', validator: validateImage, trigger: 'change' }
  ],
  activeJump: [{ required: true, message: '请选择活动链接', trigger: 'change' }],
  activeStatus: [{ required: true, message: '请选择活动状态', trigger: 'change' }],
  activeType: [{ required: true, message: '请选择活动类型', trigger: 'change' }],
  activeShowContent: [{ required: true, message: '请选择首页是否展示商品', trigger: 'change' }],
  goodsName: [
    {
      required: true,
      message: '请选择商品',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
let form = ref(
  Object.assign(
    {
      activeStatus: 1,
      activeJump: 3,
      activeType: 0,
      activeShowContent: 1
    },
    props.data
  )
)
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = props.type === 'add' ? saveMallActive : updateMallActive
      func(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
<style lang="scss">
.dialog-footer {
  text-align: right;
}
.line-height .el-form-item__label {
  line-height: 1;
  margin-top: 15px;
}
</style>
