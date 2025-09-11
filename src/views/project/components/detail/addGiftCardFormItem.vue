<template>
  <div v-for="(item, index) in boxDataList" :key="index" class="goods-container">
    <div class="goods-content-box goods_bottom20">
      <div class="goods-content-left">
        <el-row>
          <el-col :lg="12" :xl="8">
            <el-form-item
              label-width="150px"
              label="礼券ID"
              class="input-required"
              :prop="'boxDataList.' + index + '.boxNo'"
              :rules="[{ required: true, message: '礼券ID不能为空', trigger: 'blur' }]"
            >
              <Input v-model="item.boxNo" :disabled="true" @keyup="setProjectSchemeSalesPrice" />
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="礼券类型"
              :prop="'boxDataList.' + index + '.boxType'"
              :rules="[{ required: true, message: '礼券类型不能为空', trigger: 'change' }]"
            >
              <el-select
                v-model="item.boxType"
                placeholder="请选择礼券类型"
                :disabled="disabled"
                clearable
                :prop="'boxDataList.' + index + '.boxType'"
                @change="changeCardType($event, index)"
              >
                <el-option
                  v-for="item in projectGiftCardBoxTypeOptions.filter((item) => item.value !== '')"
                  :label="item.label"
                  :value="item.value"
                  :key="item.value"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="礼券面值"
              :prop="'boxDataList.' + index + '.boxShowPrice'"
              :rules="[{ required: true, message: '礼券面值不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.boxShowPrice"
                placeholder="请输入礼券面值"
                :disabled="disabled"
                @keyup="(v) => onInputBoxShowPrice(v, item)"
                @input="
                  numberFn({
                    data: boxDataList[index],
                    name: `boxShowPrice`,
                    isInt: true
                  })
                "
              >
                <template #append>元</template></Input
              >
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="礼券售价"
              :prop="'boxDataList.' + index + '.boxSalesPrice'"
              :rules="[{ required: true, message: '礼券售价不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.boxSalesPrice"
                placeholder="请输入礼券售价"
                :disabled="disabled"
                @input="
                  numberFn({
                    data: boxDataList[index],
                    name: `boxSalesPrice`
                  })
                "
                @change="(v) => onInputBoxSalesPrice(v, item)"
              >
                <template #append>元</template></Input
              >
            </el-form-item>
          </el-col>

          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="礼券数量"
              :prop="'boxDataList.' + index + '.boxNum'"
              :rules="[{ required: true, message: '礼券数量不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.boxNum"
                placeholder="请输入礼券数量"
                :disabled="disabled"
                @input="
                  numberFn({
                    data: boxDataList[index],
                    name: `boxNum`,
                    isInt: true
                  })
                "
                @change="(v) => onInputBoxNum(v, item)"
              >
                <template #append>张</template></Input
              >
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="提领页面标题"
              :prop="'boxDataList.' + index + '.boxTitle'"
              :rules="[{ required: true, message: '提领页面标题不能为空', trigger: 'blur' }]"
            >
              <Input
                v-model="item.boxTitle"
                placeholder="请输入提领页面标题"
                :disabled="disabled"
              />
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="有效日期"
              :prop="'boxDataList.' + index + '.limitTime'"
              :rules="[{ required: true, message: '有效日期不能为空', trigger: 'change' }]"
            >
              <el-date-picker
                v-model="item.limitTime"
                type="datetime"
                format="YYYY-MM-DD HH:mm:ss"
                value-format="YYYY-MM-DD HH:mm:ss"
                :default-time="getDefaultTime()"
                :disabled="disabled"
                placeholder="选择有效日期"
                style="width: 100%"
              />
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item label-width="150px" label="礼券备注">
              <Input
                v-model="item.boxRemark"
                placeholder="请输入礼券备注"
                type="textarea"
                :disabled="disabled"
              />
            </el-form-item>
          </el-col>

          <el-col :lg="12" :xl="8" v-if="item.boxType != 5">
            <el-form-item
              class="input-required"
              label-width="150px"
              label="单张礼券名义成本价"
              :prop="'boxDataList.' + index + '.boxNominalCostPrice'"
              :rules="
                type === 'opeAudit'
                  ? [{ required: true, message: '单张礼券名义成本价不能为空', trigger: 'blur' }]
                  : []
              "
            >
              <Input
                :disabled="
                  !['opeAudit', 'highEdit'].includes(type) ||
                  (['opeAudit', 'highEdit'].includes(type) && [1, 2, 3].includes(item.boxType))
                "
                v-model="item.boxNominalCostPrice"
                placeholder="请输入单张礼券名义成本价"
                @change="(v) => onInputBoxNominalCostPrice(v, item)"
                @input="
                  numberFn({
                    data: boxDataList[index],
                    name: `boxNominalCostPrice`
                  })
                "
              >
                <template #append>元</template></Input
              >
              <div class="desc" v-if="[1, 2].includes(item.boxType)">
                单张礼券名义成本价 = 礼券面值*{{ boxCardCostRate }}
              </div>
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8" v-if="item.boxMall">
            <el-form-item label="礼券商城" :label-width="'140px'">
              {{ item.boxMall }}
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              label-width="150px"
              label="登记信息开关"
              :prop="'boxDataList.' + index + '.inquiryStatus'"
            >
              <el-switch
                :disabled="disabled"
                @change="(v) => onChangeRegistrationInfoSwitch(v, index, 'inquiryStatus')"
                v-model="item.inquiryStatus"
                :active-value="0"
                :inactive-value="1"
              />
              <span class="active"> {{ item.inquiryStatus === 0 ? '开启' : '关闭' }}</span>

              <template v-if="item.inquiryStatus === 0">
                <span class="link" @click="onBookingGiftForm(index)">登记信息内容</span>
              </template>
            </el-form-item>
          </el-col>
          <el-col :lg="12" :xl="8">
            <el-form-item
              label-width="150px"
              label="首页弹屏公告开关"
              :prop="'boxDataList.' + index + '.homeHintStatus'"
            >
              <el-switch
                :disabled="disabled"
                @change="(v) => onChangeDialogInfoSwitch(v, index, 'homeHintStatus')"
                v-model="item.homeHintStatus"
                :active-value="0"
                :inactive-value="1"
              />
              <span class="active"> {{ item.homeHintStatus === 0 ? '开启' : '关闭' }}</span>

              <template v-if="item.homeHintStatus === 0">
                <span class="link" @click="onEditorDialogForm(index)">登记信息内容</span>
              </template>
            </el-form-item>
          </el-col>
        </el-row>
      </div>
      <el-button type="danger" plain :disabled="disabled" @click="delGiftCard(index)"
        >删除</el-button
      >
    </div>
  </div>
  <el-button
    type="primary"
    class="goods-spec"
    :disabled="disabled"
    @click="addGiftCard"
    size="small"
    >添加礼券数据</el-button
  >
  <template v-if="dialogVisible">
    <bookingFormDialog
      v-model="dialogVisible"
      :data="dialogData"
      @submit="onSubmitBooking"
      :disabled="disabled"
    />
  </template>
  <template v-if="h5DialogFormDialogVisible">
    <h5DialogFormDialog
      v-model="h5DialogFormDialogVisible"
      :data="h5DialogFormDialogData"
      @submit="onSubmitDialog"
      :disabled="disabled"
    />
  </template>
</template>

<script setup>
import set from 'lodash/set'
import { ref, nextTick } from 'vue'
import { projectGiftCardBoxTypeOptions } from '@/apis/project/order'
import bookingFormDialog from '@views/project/components/detail/bookingFormDialog.vue'
import h5DialogFormDialog from '@views/project/components/detail/h5DialogFormDialog.vue'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { getDefaultTime } from '@/utils'

const props = defineProps({
  modelValue: {
    type: Array,
    default: []
  },
  disabled: {
    type: Boolean,
    default: false
  },
  type: {
    type: String,
    default: ''
  },
  boxCardCostRate: {
    type: Number,
    default: -1
  }
})
const emit = defineEmits([
  'update:modelValue',
  'calcProjectGoodsCostMoneyTotal',
  'setProjectSchemeSalesPrice',
  'calcBoxNominalCostPrice',
  'changeCardType',
  'onChangeRegistrationInfoSwitch',
  'onSubmitBookingForm',
  'onSubmitDialogForm',
  'onChangeDialogInfoSwitch'
])
const boxDataList = ref(props.modelValue || [])

const setProjectSchemeSalesPrice = () => {
  emit('setProjectSchemeSalesPrice')
}

const onInputBoxNum = (v, item) => {
  if (v <= 0) return
  nextTick(() => {
    emit('calcProjectGoodsCostMoneyTotal')
  })
}

// 礼券售价
const onInputBoxSalesPrice = (v, item) => {
  if (item.boxNum <= 0) return
  nextTick(() => {
    emit('calcProjectGoodsCostMoneyTotal')
  })
}
// 礼券面值
const onInputBoxShowPrice = (v, item) => {
  emit('calcBoxNominalCostPrice')
  emit('setProjectSchemeSalesPrice')
  if (item.boxNum <= 0) return
  nextTick(() => {
    emit('calcProjectGoodsCostMoneyTotal')
  })
}
// 单张礼券名义成本价
const onInputBoxNominalCostPrice = (v, item) => {
  if (item.boxNum <= 0) return
  nextTick(() => {
    emit(`calcProjectGoodsCostMoneyTotal`)
  })
}

// 添加礼券数据
const addGiftCard = () => {
  boxDataList.value.push({
    boxNo: new Date().getTime(),
    inquiryDTOList: [],
    inquiryStatus: 1,
    homeHintStatus: 1
  })
  onUpdateValue()
}
const delGiftCard = (index) => {
  boxDataList.value.splice(index, 1)
  onUpdateValue()
  emit(`calcProjectGoodsCostMoneyTotal`)
}

const changeCardType = (v, index) => {
  set(boxDataList.value, index, {
    boxNo: boxDataList.value[index]?.boxNo,
    boxType: v,
    inquiryDTOList: [],
    inquiryStatus: 1,
    homeHintStatus: 1
  })
  onUpdateValue()
  emit('changeCardType')
}
const onChangeRegistrationInfoSwitch = (v, index) => {
  emit('onChangeRegistrationInfoSwitch', v, index)
}
const bookingFormDialogDataIndex = ref()
const dialogVisible = ref(false)
let dialogData = ref({})
const onBookingGiftForm = (index) => {
  // if (props.disabled) return
  bookingFormDialogDataIndex.value = index
  dialogData.value = boxDataList.value[index].inquiryDTOList || []
  dialogVisible.value = true
}
const onSubmitBooking = (formData) => {
  emit('onSubmitBookingForm', formData, bookingFormDialogDataIndex.value)
}
const onChangeDialogInfoSwitch = (v, index) => {
  emit('onChangeDialogInfoSwitch', v, index)
}
const h5DialogFormDialogDataIndex = ref()
const h5DialogFormDialogVisible = ref(false)
let h5DialogFormDialogData = ref()
const onEditorDialogForm = (index) => {
  // if (props.disabled) return
  h5DialogFormDialogDataIndex.value = index
  const { homeHintContent } = boxDataList.value[index] || {}
  h5DialogFormDialogData.value = {
    homeScreenContent: homeHintContent
  }
  h5DialogFormDialogVisible.value = true
}
const onSubmitDialog = (formData) => {
  emit('onSubmitDialogForm', formData, h5DialogFormDialogDataIndex.value)
}

const onUpdateValue = () => {
  nextTick(() => {
    emit('update:modelValue', boxDataList.value)
  })
}
defineExpose({
  setDefaultValue: (value) => {
    boxDataList.value = value
  }
})
</script>
<style lang="scss" scoped>
.active {
  margin-left: 6px;
}
.link {
  margin-left: 16px;
}
.goods-content-box {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.goods-content-left {
  width: 90%;
}

.goods_bottom20 {
  width: 100%;
  background: #f5f5f5;
  padding: 15px 0 3px;
  border-radius: 5px;
  box-sizing: border-box;

  .el-col {
    margin-bottom: 18px;
  }
}

.goods-spec {
  padding: 8px 20px;
  font-size: 14px;
}
</style>
