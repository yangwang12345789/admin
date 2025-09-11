<template>
  <el-dialog
    :align-center="true"
    :title="title"
    :model-value="modelValue"
    width="800px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="150px"
      :disabled="type === 'view'"
    >
      <el-form-item label="礼券名称" prop="boxShowName">
        <Input v-model="form.boxShowName" placeholder="请输入礼券名称" />
      </el-form-item>
      <el-form-item label="礼券标题" prop="boxTitle">
        <Input v-model="form.boxTitle" placeholder="请输入礼券标题" />
      </el-form-item>
      <el-form-item label="礼券类型" prop="boxType">
        <el-select
          v-model="form.boxType"
          placeholder="请选择礼券类型"
          :disabled="type === 'project'"
          v-if="form.boxType !== 6"
        >
          <el-option
            v-for="item in boxTypeOptions.filter((item) => item.value !== '' && item.value !== 6)"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
        <Input v-else disabled value="食堂换购" />
      </el-form-item>
      <el-form-item label="项目编号" prop="projectNo" class="input-required">
        <Input
          :disabled="type === 'project'"
          v-model="form.projectNo"
          placeholder="请输入项目编号"
        />
      </el-form-item>

      <el-form-item label="登记信息开关" prop="registrationInfoSwitch">
        <el-switch
          @change="(v) => onChangeRegistrationInfoSwitch(v)"
          v-model="form.registrationInfoSwitch"
          :active-value="0"
          :inactive-value="1"
        />
        <span class="active"> {{ form.registrationInfoSwitch === 0 ? '开启' : '关闭' }}</span>

        <template v-if="form.registrationInfoSwitch === 0">
          <span class="link" @click="onBookingGiftForm">登记信息内容</span>
        </template>
      </el-form-item>

      <el-form-item label="首页弹屏公告开关" prop="homeScreenStatus">
        <el-switch
          @change="(v) => onChangeDialogInfoSwitch(v)"
          v-model="form.homeScreenStatus"
          :active-value="0"
          :inactive-value="1"
        />
        <span class="active"> {{ form.homeScreenStatus === 0 ? '开启' : '关闭' }}</span>

        <template v-if="form.homeScreenStatus === 0">
          <span class="link" @click="onEditorDialogForm">登记信息内容</span>
        </template>
      </el-form-item>

      <el-form-item label="启动页图片" prop="boxStartImg">
        <UploadPreviewButton
          tips="启动页图片建议尺寸必须为宽750 * 高1024(像素)"
          v-model="form.boxStartImg"
        />
      </el-form-item>

      <el-form-item label="banner图" prop="boxImg">
        <UploadPreviewButton
          tips="banner图建议尺寸必须为宽750 * 高350(像素)"
          v-model="form.boxImg"
        />
      </el-form-item>

      <el-form-item
        v-if="type === 'project' || type === 'view'"
        label="关联商城名称"
        class="input-required"
      >
        <Input v-model="form.mallName" :disabled="true" />
      </el-form-item>
      <el-form-item v-else label="关联商城名称" prop="mallName" class="input-required">
        <AutoComplete
          placement="top"
          v-model="form.mallName"
          placeholder="请选择关联商城名称"
          :suggestionsApi="listMall"
          valueKey="mallId"
          nameKey="mallName"
          @select="onSelectMall"
          arrayKey="mallList"
        />
      </el-form-item>
      <el-form-item label="逾期商城状态" prop="overdueMallStatus">
        <el-radio-group v-model="form.overdueMallStatus">
          <el-radio :value="0">关闭</el-radio>
          <el-radio :value="1">开启</el-radio>
        </el-radio-group>
      </el-form-item>
      <template v-if="form.boxType === 4">
        <el-form-item label="分类导航显示状态" prop="showScene">
          <el-radio-group v-model="form.showScene">
            <el-radio :value="0">不展示</el-radio>
            <el-radio :value="1">展示</el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item label="价格筛选显示状态" prop="showPriceStatus">
          <el-radio-group v-model="form.showPriceStatus">
            <el-radio :value="0">不展示</el-radio>
            <el-radio :value="1">展示</el-radio>
          </el-radio-group>
        </el-form-item>
      </template>
      <template v-if="form.showPriceStatus == 1">
        <el-form-item label="价格标签" prop="showPriceTag">
          <Input v-model="form.showPriceTag" placeholder="价格标签，多个以“,”号分隔" />
        </el-form-item>
      </template>

      <template v-if="type === 'project'">
        <el-form-item label="礼券金额" prop="boxPrice">
          <Input v-model="form.boxPrice" placeholder="请输入礼券金额" :disabled="true" />
        </el-form-item>

        <el-form-item label="生成数量" prop="generateNum">
          <Input v-model="form.generateNum" placeholder="最多可生成3000个" :disabled="true" />
        </el-form-item>

        <el-form-item label="有效日期" prop="limitTime">
          <el-date-picker
            v-model="form.limitTime"
            type="datetime"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :default-time="getDefaultTime()"
            placeholder="选择有效日期"
            style="width: 100%"
            :disabled="type !== 'project'"
          />
        </el-form-item>
      </template>

      <template v-if="type === 'sampleCard'">
        <el-form-item
          label="礼券金额"
          prop="boxPrice"
          :rules="[{ required: true, message: '请输入礼券金额', trigger: 'blur' }]"
        >
          <Input
            v-model="form.boxPrice"
            @input="
              numberFn({
                data: form,
                name: `boxPrice`
              })
            "
            placeholder="请输入礼券金额"
          />
        </el-form-item>

        <el-form-item
          label="有效日期"
          prop="limitTime"
          :rules="[{ required: true, message: '请选择有效日期', trigger: 'change' }]"
        >
          <el-date-picker
            v-model="form.limitTime"
            type="datetime"
            format="YYYY-MM-DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            :default-time="getDefaultTime()"
            placeholder="选择有效日期"
            style="width: 100%"
          />
        </el-form-item>
      </template>
      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" placeholder="请输入备注" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="close">关 闭</el-button>
        <el-button v-if="type !== 'view'" type="primary" :loading="loading" @click="submit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
  <template v-if="dialogVisible">
    <bookingFormDialog
      v-model="dialogVisible"
      :data="dialogData"
      @submit="onSubmitBooking"
      :disabled="type === 'view'"
    />
  </template>
  <template v-if="h5DialogFormDialogVisible">
    <h5DialogFormDialog
      :disabled="type === 'view'"
      v-model="h5DialogFormDialogVisible"
      :data="h5DialogFormDialogData"
      @submit="onSubmitDialog"
    />
  </template>
</template>
<script setup>
import { ref } from 'vue'
import { listMall, boxTypeOptions } from '@/apis/gift/giftCard'
import bookingFormDialog from '@views/project/components/detail/bookingFormDialog.vue'
import h5DialogFormDialog from '@views/project/components/detail/h5DialogFormDialog.vue'
import { getDefaultTime } from '@/utils'

const props = defineProps(['modelValue', 'data', 'title', 'type'])
const emit = defineEmits(['update:modelValue', 'onSubmit'])

const onSelectMall = (val) => {
  form.value.mallId = val.mallId
  form.value.mallName = val.mallName
}
const rules = ref({
  boxShowName: [{ required: true, message: '礼券名称不能为空', trigger: 'blur' }],
  boxTitle: [{ required: true, message: '礼券标题不能为空', trigger: 'blur' }],
  boxTitle: [{ required: true, message: '礼券标题不能为空', trigger: 'blur' }],
  projectNo: [{ required: true, message: '项目编号不能为空', trigger: 'blur' }],
  boxType: [{ required: true, message: '礼券类型不能为空', trigger: 'change' }],
  mallName: [
    {
      required: true,
      message: '请选择有效的关联商城名称',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
let form = ref(
  Object.assign(
    {
      overdueMallStatus: 0,
      showScene: 0,
      showPriceStatus: 0,
      registrationInfoSwitch: 1,
      registrationInfoList: [],
      homeScreenStatus: 1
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

      emit('onSubmit', form.value)
    }
  })
}

const onChangeRegistrationInfoSwitch = (v) => {
  if (v === 1) {
    form.value.registrationInfoList = []
  }
}
const dialogVisible = ref(false)
let dialogData = ref()
const onBookingGiftForm = () => {
  dialogData.value = form.value.registrationInfoList || []
  dialogVisible.value = true
}

const onChangeDialogInfoSwitch = (val) => {
  if (val === 1) {
    form.value.homeScreenContent = ''
  }
}

const onSubmitBooking = (formData) => {
  form.value.registrationInfoList = formData
}
const h5DialogFormDialogVisible = ref(false)
let h5DialogFormDialogData = ref()
const onEditorDialogForm = () => {
  const { homeScreenContent } = form.value
  h5DialogFormDialogData.value = {
    homeScreenContent
  }
  h5DialogFormDialogVisible.value = true
}

const onSubmitDialog = (formData) => {
  form.value = {
    ...form.value,
    ...formData
  }
}

defineExpose({
  close,
  setLoading: (v) => {
    loading.value = v
  }
})
</script>
<style lang="scss" scoped>
.dialog-footer {
  text-align: right;
}
.link {
  margin-left: 16px;
}
.active {
  margin-left: 6px;
}
</style>
