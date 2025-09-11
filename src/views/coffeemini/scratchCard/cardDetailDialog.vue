<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加刮刮卡' : type === 'edit' ? '修改刮刮卡' : '查看'"
    :model-value="modelValue"
    width="80%"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form
      ref="formRef"
      :model="form"
      :rules="rules"
      label-width="120px"
      :disabled="type === 'view'"
    >
      <el-form-item label="刮刮卡名称" prop="cardTempName">
        <Input v-model="form.cardTempName" placeholder="请输入卡券名称" />
      </el-form-item>

      <el-form-item label="项目编号" prop="projectNo">
        <Input v-model="form.projectNo" placeholder="请输入项目编号" />
      </el-form-item>
      <el-form-item label="选择门店" prop="storeIds" class="input-required">
        <el-select v-model="form.storeIds" multiple placeholder="请选择" style="width: 100%">
          <el-option
            v-for="item in storeOptions"
            :key="item.value"
            :label="item.label"
            :value="item.value"
          />
        </el-select>
      </el-form-item>

      <el-form-item label="价格显示状态" prop="goodsPriceShowStatus">
        <el-radio-group v-model="form.goodsPriceShowStatus">
          <el-radio :value="1">不显示</el-radio>
          <el-radio :value="0">显示</el-radio>
        </el-radio-group>
      </el-form-item>

      <el-form-item label="奖项信息" class="input-required">
        <AwardFormList
          v-model="form.awardsList"
          @updateTotalAwardNum="updateTotalAwardNum"
          :type="type"
        />
      </el-form-item>

      <el-form-item label="奖项总数" prop="scratchOffAwardNum">
        <Input v-model="form.scratchOffAwardNum" :disabled="true" />
      </el-form-item>
      <el-form-item label="有效日期" prop="limitTime" v-if="type === 'add'">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :default-time="getDefaultTime()"
          style="width: 100%"
          placeholder="请选择有效期"
        />
      </el-form-item>
      <el-form-item label="使用说明" prop="useDirection">
        <Input v-model="form.useDirection" type="textarea" :rows="3" placeholder="请输入使用说明" />
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <Input v-model="form.remark" type="textarea" :rows="3" placeholder="请输入备注" />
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
</template>
<script setup>
import { ref, onBeforeMount } from 'vue'
import { generateScratchOffCard, updateCoffeeMiniCardTemp } from '@/apis/coffeemini/scratchCard'
import { getDefaultTime } from '@/utils'
import { queryAllCoffeeStoreList } from '@/apis/coffeemini/store'
import { ElMessage } from 'element-plus'
import AwardFormList from './AwardFormList.vue'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  cardTempName: [{ required: true, message: '卡券名称不能为空', trigger: 'blur' }],
  scratchOffAwardNum: [{ required: true, message: '不能为空', trigger: 'blur' }],
  storeIds: [{ required: true, message: '门店不能为空', trigger: 'change' }],
  goodsPriceShowStatus: [{ required: true, message: '不能为空', trigger: 'change' }],
  limitTime: [{ required: true, message: '有效日期不能为空', trigger: 'blur' }]
})

const formRef = ref()
let form = ref(Object.assign({}, { goodsPriceShowStatus: 1, awardsList: [] }, props.data))
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const storeOptions = ref([])
const getStoreData = () => {
  queryAllCoffeeStoreList({
    pageNum: 1,
    pageSize: 100
  }).then((response) => {
    storeOptions.value = response.data.storeList.map((item) => ({
      label: item.storeName,
      value: item.storeId
    }))
  })
}
const updateTotalAwardNum = () => {
  const localValue = JSON.parse(JSON.stringify(form.value.awardsList))
  form.value.scratchOffAwardNum = localValue.reduce(
    (sum, item) => sum + (Number(item.awardNum) || 0),
    0
  )
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      console.log('提交的数据：', form.value.awardsList)

      let func = props.type === 'add' ? generateScratchOffCard : updateCoffeeMiniCardTemp

      const { storeIds } = form.value
      let storeIdList
      if (Array.isArray(storeIds) && storeIds.length > 0) {
        storeIdList = storeIds.join(',')
      } else {
        storeIdList = storeIds
      }
      func({
        ...form.value,
        storeIds: storeIdList
      }).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success(props.type === 'add' ? '新增成功' : '修改成功')
          emit('onRefresh')
        }
      })
    }
  })
}
onBeforeMount(() => {
  getStoreData()
})
</script>
