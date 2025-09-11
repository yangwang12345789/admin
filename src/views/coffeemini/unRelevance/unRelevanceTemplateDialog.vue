<template>
  <el-dialog
    :align-center="true"
    title="关联模板"
    :model-value="modelValue"
    width="600px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="130px">
      <p style="font-size: 16px; margin: -10px 0 30px 30px">
        已选中{{ form.cardIdList.length }}条{{
          form.cardType == 0 ? '兑换卡' : form.cardType == 1 ? '充值卡' : '自提卡'
        }}数据
      </p>

      <el-form-item label="项目编号" prop="projectNo">
        <AutoComplete
          v-model="form.projectNo"
          placeholder="请输入项目编号"
          :suggestionsApi="queryProjectInfoByProjectNo"
          :hasNo="true"
          valueKey="projectNo"
          nameKey="projectName"
          searchKey="projectNo"
          @select="onSelect"
        />
      </el-form-item>

      <el-form-item label="选择卡券" prop="projectCardId" class="input-required">
        <el-select
          v-model="form.projectCardId"
          @change="changeCardInfo"
          placeholder="请选择业务类型"
          clearable
          style="width: 100%"
        >
          <el-option
            v-for="dict in relevanceCardList"
            :key="dict.projectCardId"
            :label="
              dict.cardShowPrice +
              '型' +
              coffeeCardTypeOptionsMapping.get(dict?.cardType)?.label +
              '-' +
              dict.cardNum +
              '张'
            "
            :value="dict.projectCardId"
          />
        </el-select>
      </el-form-item>

      <template v-if="[0, 2].includes(form.cardType)">
        <el-form-item label="商品信息" prop="goodsNoAndGoodsName">
          <Input
            v-model="form.goodsNoAndGoodsName"
            type="textarea"
            :autosize="true"
            placeholder="请输入商品信息"
            :disabled="true"
            :showWordLimit="false"
          />
        </el-form-item>
      </template>

      <el-form-item label="有效日期" prop="limitTime">
        <el-date-picker
          v-model="form.limitTime"
          type="datetime"
          format="YYYY-MM-DD HH:mm:ss"
          value-format="YYYY-MM-DD HH:mm:ss"
          :default-time="getDefaultTime()"
          :disabled="true"
          style="width: 100%"
          placeholder="选择有效日期"
        />
      </el-form-item>

      <template v-if="[0].includes(form.cardType)">
        <el-form-item label="价格显示状态" prop="goodsPriceShowStatus">
          <el-radio-group v-model="form.goodsPriceShowStatus">
            <el-radio :value="1">不显示</el-radio>
            <el-radio :value="0">显示</el-radio>
          </el-radio-group>
        </el-form-item>
      </template>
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
  unRelevanceReleTemp,
  unRelevanceProjectMiniCardList,
  queryProjectInfoByProjectNo
} from '@/apis/coffeemini/unRelevance'
import { coffeeCardTypeOptionsMapping } from '@/apis/coffeemini/card'
import { getDefaultTime } from '@/utils'

const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
let form = ref(props.data)
const onSelect = (val) => {
  form.value.projectNo = val.projectNo
  form.value.projectId = val.projectId
  inputProjectNoCardList(val.projectId)
}

const rules = ref({
  projectNo: [
    {
      required: true,
      message: '请选择项目编号',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      unRelevanceReleTemp(form.value).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()
          ElMessage.success('关联成功')
          emit('onRefresh')
        }
      })
    }
  })
}
const relevanceCardList = ref([])
const inputProjectNoCardList = (v) => {
  let data = {
    projectId: v,
    cardType: form.value.cardType
  }
  unRelevanceProjectMiniCardList(data).then((response) => {
    if (response.resCode == '200') {
      relevanceCardList.value = response.data
      if (!response.data.length) {
        form.value.projectCardId = undefined
        form.value.limitTime = undefined
        form.value.goodsNoAndGoodsName = undefined
      }
    }
  })
}

const changeCardInfo = (val) => {
  let obj =
    relevanceCardList.value.find((item) => {
      return (item['projectCardId'] = val)
    }) || {}
  form.value.projectCardId = obj.projectCardId
  form.value.limitTime = obj.limitTime
  form.value.goodsNoAndGoodsName = obj.goodsNoAndGoodsName
}
</script>
