<template>
  <el-dialog
    :align-center="true"
    title="申请礼券预生成"
    :model-value="modelValue"
    width="1200px"
    append-to-body
    :close-on-click-modal="false"
    :destroy-on-close="true"
    @close="close"
  >
    <el-form ref="formRef" :model="form" :rules="rules" label-width="80px">
      <el-row>
        <el-col :span="14">
          <el-form-item label="项目名称" prop="projectName">
            <Input v-model="form.projectName" :disabled="true" placeholder="项目名称" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目序列号" prop="serialNumber">
            <Input v-model="form.serialNumber" :disabled="true" placeholder="项目序列号" />
          </el-form-item>
        </el-col>
        <el-col :span="14">
          <el-form-item label="客户名称" prop="name">
            <Input v-model="form.name" :disabled="true" placeholder="客户名称" />
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="项目金额" prop="projectMoney">
            <Input v-model="form.projectMoney" :disabled="true" placeholder="项目金额" />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="礼券数据">
            <el-table :data="form.giftCardPriceNumDTOList" :border="true" class="table">
              <el-table-column prop="boxNo" label="礼券ID" align="center" width="125" />
              <el-table-column prop="price" label="礼券售价(元)" align="center" width="75" />
              <el-table-column prop="boxPrice" label="礼券面值(元)" align="center" width="75" />
              <el-table-column prop="boxNum" label="礼券数量" align="center" width="75" />
              <el-table-column prop="boxNum" label="礼券数量" align="center" width="75" />
              <el-table-column prop="boxType" label="礼券类型" align="center" width="140" />
              <el-table-column prop="boxTitle" label="提领页面标题" align="center" width="135" />
              <el-table-column prop="limitTime" label="有效日期" align="center" width="100">
                <template #default="scope">
                  <p>{{ scope.row.limitTime.substr(0, 10) }}</p>
                </template>
              </el-table-column>
              <el-table-column prop="boxRemark" label="礼券备注" align="center" />
              <el-table-column prop="boxMall" label="礼券商城" align="center" width="140" />
            </el-table>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="项目商品">
            <el-table :data="form.projectNeedGoodsList" :border="true" class="table">
              <el-table-column prop="boxNo" label="礼券ID" align="center" width="160" />
              <el-table-column label="方案名称" align="center" width="180">
                <template #default="scope">
                  <Input
                    v-model="scope.row.needParcelName"
                    type="textarea"
                    :autosize="true"
                    resize="none"
                    :disabled="true"
                    :showWordLimit="false"
                  />
                </template>
              </el-table-column>
              <el-table-column label="方案明细" align="center">
                <template #default="scope">
                  <Input
                    v-model="scope.row.schemeDetail"
                    type="textarea"
                    :rows="3"
                    :disabled="true"
                  />
                </template>
              </el-table-column>
              <el-table-column
                prop="needGoodsPrice"
                label="方案商品价格(商城商品显示价格)"
                align="center"
                width="140"
              />
              <el-table-column label="销售备注" align="center" width="140">
                <template #default="scope">
                  <Input
                    v-model="scope.row.salesRemark"
                    type="textarea"
                    :autosize="true"
                    resize="none"
                    :disabled="true"
                    :showWordLimit="false"
                  />
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
        </el-col>
        <el-col :span="12" v-show="viewType === 'audit'">
          <el-form-item label="申请人" prop="applyName">
            <Input v-model="form.applyName" :disabled="true" placeholder="申请人" />
          </el-form-item>
        </el-col>
        <el-col :span="10" v-show="viewType === 'audit'">
          <el-form-item label="申请时间" prop="createTime">
            <Input v-model="form.createTime" :disabled="true" placeholder="申请时间" />
          </el-form-item>
        </el-col>
        <el-col :span="22" v-show="viewType === 'audit'">
          <el-form-item label="审核记录" prop="auditLog">
            <span class="log">{{ form.auditLog }}</span>
          </el-form-item>
        </el-col>
      </el-row>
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
import { saveGenerateBoxApply } from '@/apis/project/giftBuild'
import { ElMessage } from 'element-plus'
import cloneDeep from 'lodash/cloneDeep'

const props = defineProps(['modelValue', 'data'])
const emit = defineEmits(['update:modelValue', 'onRefresh'])
const rules = ref({
  supplementFileList: [{ required: true, message: '补充附件不能为空', trigger: 'change' }]
})

const formRef = ref()
let form = ref(cloneDeep(props.data))
const loading = ref(false)
const close = () => {
  formRef.value?.resetFields && formRef.value?.resetFields()
  emit('update:modelValue', false)
}

const submit = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      loading.value = true

      saveGenerateBoxApply(form.value?.projectId).then((response) => {
        loading.value = false
        if (response.resCode == '200') {
          close()

          ElMessage.success('提交成功')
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
.log {
  background-color: #f5f7fa;
  border: 1px solid #dfe4ed;
  color: #303030;
  padding: 5px 15px;
  display: block;
  line-height: 1.5;
  border-radius: 4px;
  white-space: pre-wrap;
  min-height: 70px;
}
</style>
