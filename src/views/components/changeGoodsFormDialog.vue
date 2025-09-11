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
        <span class="title">变更订单商品</span>
        <span class="subtitle">{{ data.subtitle }}</span>
      </div>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="140px">
      <template v-if="!data.isBatch">
        <el-form-item label="发货单号">
          <Input v-model="form.odNo" placeholder="请输入发货单号" :disabled="true" />
        </el-form-item>
      </template>
      <template v-else>
        <el-form-item label="变更订单数量">
          <Input v-model="form.orderCount" placeholder="请输入变更订单数量" :disabled="true" />
        </el-form-item>
      </template>

      <el-form-item label="原商品编码">
        <Input v-model="form.beforeGoodsNo" placeholder="请输入原商品编码" :disabled="true" />
      </el-form-item>

      <el-form-item label="原商品名称">
        <Input v-model="form.beforeGoodsName" placeholder="请输入原商品名称" :disabled="true" />
      </el-form-item>

      <el-form-item label="原结算价">
        <Input
          v-model="form.beforeGoodsOneSupPrice"
          placeholder="请输入原结算价"
          :disabled="true"
        />
      </el-form-item>

      <el-form-item label="原供应商/子供应商" v-hasPermi="['project:detail:supName']">
        <Input
          v-model="form.beforeSupName"
          placeholder="请输入原供应商/子供应商"
          :disabled="true"
        />
      </el-form-item>

      <el-form-item label="商品编码" prop="goodsNo" class="input-required">
        <AutoComplete
          v-model="form.goodsNo"
          placeholder="请输入商品编码"
          :suggestionsApi="queryGoodSpuInfoByGoodsNo"
          valueKey="goodsId"
          nameKey="goodsNo"
          @select="onSelectGoods"
          :isNotEmpty="true"
        />
      </el-form-item>

      <el-form-item label="商品名称">
        <Input v-model="form.goodsName" placeholder="请输入商品名称" :disabled="true" />
      </el-form-item>
      <el-form-item
        label="商品规格"
        v-if="form.goodsType == 0"
        class="input-required"
        props="skuId"
        :rules="[
          {
            required: true,
            message: '请选择商品规格',
            trigger: 'change'
          }
        ]"
      >
        <el-select v-model="form.skuId" placeholder="请选择商品规格">
          <el-option
            v-for="dict in form.goodsSkuList"
            :key="dict.skuId"
            :label="dict.cateVals"
            :value="dict.skuId"
          />
        </el-select>
      </el-form-item>
      <el-form-item label="供货价">
        <Input v-model="form.spuOneSupPrice" placeholder="请输入供货价" :disabled="true" />
      </el-form-item>

      <el-form-item label="供应商" v-hasPermi="['project:detail:supName']">
        <Input v-model="form.supName" placeholder="请输入供应商" :disabled="true" />
      </el-form-item>

      <el-form-item label="发货内容">
        <Input
          v-model="form.deliveryContent"
          type="textarea"
          :rows="4"
          placeholder="请输入发货内容"
          :disabled="true"
        />
      </el-form-item>

      <template v-if="form.beforeGoodsOneSupPrice < form.spuOneSupPrice">
        <el-form-item label="审核人手机号">
          <Input
            v-model="form.changeGoodsAuditMobile"
            placeholder="请输入审核人手机号"
            :disabled="true"
          />
        </el-form-item>

        <el-form-item label="验证码" class="input_required">
          <Input
            v-model="form.authCode"
            placeholder="请输入验证码"
            style="width: 76%; margin-right: 4%"
          />
          <el-button type="primary" plain @click="getCode" style="width: 20%">
            <span v-show="showCode">获取验证码</span>
            <span v-show="!showCode" class="countDown">{{ countDown }} s</span>
          </el-button>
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
import { queryGoodSpuInfoByGoodsNo } from '@/apis/project/deliveryOrder'
import { ElMessage } from 'element-plus'
import { updateOrderGoods, batchUpdateOrderGoods } from '@/apis/project/deliveryOrder'
import { sendMobileCode } from '@/apis/common'
import { pick } from 'lodash'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const onSelectGoods = (val) => {
  form.value.goodsId = val.goodsId
  form.value.goodsNo = val.goodsNo
  form.value.goodsName = val.goodsName
  form.value.spuOneSupPrice = val.spuOneSupPrice
  form.value.goodsType = val.goodsType
  form.value.deliveryContent = val.deliveryContent
  form.value.supName = val.supName
  form.value.goodsSkuList = val.goodsSkuList
}
const rules = ref({
  goodsNo: [
    {
      required: true,
      message: '请输入商品编码',
      trigger: 'blur'
    }
  ]
})

const formRef = ref()
let form = ref(props.data)
const loading = ref(false)

const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}
const showCode = ref(true)
const timer = ref()
const TIME_COUNT = 60
const countDown = ref()
const getCode = () => {
  if (showCode.value) {
    sendMobileCode(form.value.changeGoodsAuditMobile).then((response) => {
      if (response.resCode === '200') {
        ElMessage.success('验证码发送成功')
        // 验证码倒计时
        if (!timer.value) {
          countDown.value = TIME_COUNT
          showCode.value = false
          timer.value = setInterval(() => {
            if (countDown.value > 0 && countDown.value <= TIME_COUNT) {
              countDown.value--
            } else {
              showCode.value = true
              clearInterval(timer.value)
              timer.value = null
            }
          }, 1000)
        }
      }
    })
  }
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      let func,
        formData = {}
      if (!props.data.isBatch) {
        func = updateOrderGoods
        formData = pick(form.value, ['odId', 'goodsId', 'skuId', 'authCode'])
      } else {
        func = batchUpdateOrderGoods
        formData = pick(form.value, ['odIdList', 'goodsId', 'skuId', 'authCode'])
      }
      func(formData).then((response) => {
        loading.value = false
        if (response.resCode === '200') {
          ElMessage.success('修改成功')
          close()
          emit('onRefresh')
        }
      })
    }
  })
}
</script>
