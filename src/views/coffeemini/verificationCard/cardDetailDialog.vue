<template>
  <el-dialog
    :align-center="true"
    :title="type === 'add' ? '添加核销卡' : type === 'edit' ? '修改核销卡' : '查看'"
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
      label-width="120px"
      :disabled="type === 'view'"
    >
      <el-form-item label="核销卡名称" prop="cardTempName">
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

      <el-form-item label="商品信息" class="input-required">
        <el-table :data="form.writeOffGoodsList" border class="project_goods_list_wrap">
          <el-table-column type="index" align="center" width="50" />
          <el-table-column label="商品名称" align="center">
            <template #default="scope">
              <el-form-item
                label=""
                label-width="0"
                required
                :prop="`writeOffGoodsList[${scope.$index}].exchangeGoodsName`"
                :rules="[{ required: true, message: '请输入商品名称', trigger: 'blur' }]"
              >
                <Input
                  v-model="scope.row.exchangeGoodsName"
                  placeholder="请输入商品名称"
                  type="textarea"
                  :autosize="true"
                  :showWordLimit="false"
                />
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column label="售价" align="center">
            <template #default="scope">
              <el-form-item
                label=""
                label-width="0"
                required
                :prop="`writeOffGoodsList[${scope.$index}].exchangeGoodsPrice`"
                :rules="[{ required: true, message: '请输入售价', trigger: 'blur' }]"
              >
                <Input
                  v-model="scope.row.exchangeGoodsPrice"
                  placeholder="请输入售价"
                  @input="
                    numberFn({
                      data: form,
                      name: `writeOffGoodsList[${scope.$index}].exchangeGoodsPrice`
                    })
                  "
                />
              </el-form-item>
            </template>
          </el-table-column>
          <el-table-column label="供货价" align="center">
            <template #default="scope">
              <el-form-item
                label=""
                label-width="0"
                required
                :prop="`writeOffGoodsList[${scope.$index}].exchangeSupPrice`"
                :rules="[{ required: true, message: '请输入供货价', trigger: 'blur' }]"
              >
                <Input
                  v-model="scope.row.exchangeSupPrice"
                  placeholder="请输入供货价"
                  @input="
                    numberFn({
                      data: form,
                      name: `writeOffGoodsList[${scope.$index}].exchangeSupPrice`
                    })
                  "
                />
              </el-form-item>
            </template>
          </el-table-column>

          <el-table-column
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
          <template #append>
            <div style="padding: 10px">
              <el-button type="primary" size="small" icon="plus" @click="addProjectCost"
                >添加商品</el-button
              >
            </div>
          </template>
        </el-table>
      </el-form-item>

      <el-form-item label="价格显示状态" prop="goodsPriceShowStatus">
        <el-radio-group v-model="form.goodsPriceShowStatus">
          <el-radio :value="1">不显示</el-radio>
          <el-radio :value="0">显示</el-radio>
        </el-radio-group>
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
import {
  saveCoffeeMiniCardTemp,
  updateCoffeeMiniCardTemp
} from '@/apis/coffeemini/verificationCard'
import useCommonMixins from '@/hooks/useCommonMixins'
const { numberFn } = useCommonMixins()
import { queryAllCoffeeStoreList } from '@/apis/coffeemini/store'
import { ElMessage } from 'element-plus'
const props = defineProps(['modelValue', 'data', 'type'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])

const rules = ref({
  cardTempName: [{ required: true, message: '卡券名称不能为空', trigger: 'blur' }],
  storeIds: [{ required: true, message: '门店不能为空', trigger: 'change' }],
  goodsPriceShowStatus: [{ required: true, message: '不能为空', trigger: 'change' }]
})

const formRef = ref()
let form = ref(Object.assign({}, { writeOffGoodsList: [] }, props.data))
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
/** 添加项目成本按钮操作 */
const addProjectCost = () => {
  form.value.writeOffGoodsList.push({
    exchangeGoodsName: '',
    exchangeGoodsPrice: '',
    exchangeSupPrice: ''
  })
}
// 删除项目成本按钮操作
const handleCostDelete = (row, index) => {
  form.value.writeOffGoodsList.splice(index, 1)
}
const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true
      let func = props.type === 'add' ? saveCoffeeMiniCardTemp : updateCoffeeMiniCardTemp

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
